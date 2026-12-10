/**
 * Detalle público de un campo que no superó la validación.
 * Solo contiene información segura para exponer al consumidor de la API.
 */
export interface FieldError {
  readonly field: string;
  readonly message: string;
}

/**
 * Representación estable de un error HTTP.
 * El adaptador de salida puede serializarla sin filtrar información interna.
 */
export interface HttpProblem {
  readonly status: number;
  readonly code: string;
  readonly message: string;
  readonly details?: FieldError[];
}