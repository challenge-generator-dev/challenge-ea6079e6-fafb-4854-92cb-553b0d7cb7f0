/**
 * Contexto seguro para diagnosticar un error sin incorporarlo a la respuesta HTTP.
 * El índice abierto permite agregar datos operativos sin acoplar el puerto al transporte.
 */
export interface ErrorLogContext {
  readonly [key: string]: unknown;
  readonly requestId?: string;
  readonly method?: string;
  readonly path?: string;
  readonly statusCode?: number;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/** Entrada inmutable que conserva el error original para diagnóstico interno. */
export interface ErrorLogEntry {
  readonly error: unknown;
  readonly context: ErrorLogContext;
  readonly occurredAt: string;
}

/**
 * Puerto de salida para registrar fallos. Las implementaciones deciden el destino,
 * pero nunca deben propagar el error recibido ni exponerlo al cliente.
 */
export interface ErrorLogger {
  logError(error: unknown, context?: ErrorLogContext): void;
}

/**
 * Construye una entrada consistente y permite inyectar la fecha en pruebas.
 * No inspecciona ni transforma el error: la causa original queda disponible para
 * la infraestructura de observabilidad.
 */
export function createErrorLogEntry(
  error: unknown,
  context: ErrorLogContext = {},
  occurredAt: Date = new Date(),
): ErrorLogEntry {
  return {
    error,
    context: Object.freeze({ ...context }),
    occurredAt: occurredAt.toISOString(),
  };
}

export type ErrorLoggerPort = ErrorLogger;