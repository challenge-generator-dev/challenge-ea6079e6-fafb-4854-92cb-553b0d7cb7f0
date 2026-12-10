import type {
  ErrorLogContext,
  ErrorLogger,
  ErrorLogEntry,
} from "../../../domain/ports/error-logger";

export type ConsoleErrorWriter = Pick<Console, "error">;

export class ConsoleErrorLogger implements ErrorLogger {
  private readonly writer: ConsoleErrorWriter;

  constructor(writer: ConsoleErrorWriter = console) {
    this.writer = writer;
  }

  logError(error: unknown, context: ErrorLogContext = {}): void {
    const entry: ErrorLogEntry = {
      error,
      context,
      occurredAt: new Date().toISOString(),
    };
    const method = entry.context.method ?? "UNKNOWN";
    const path = entry.context.path ?? "unknown-path";
    const statusCode = entry.context.statusCode ?? 500;
    const requestId = entry.context.requestId ?? "no-request-id";

    this.writer.error(
      `[catalog-api] ${entry.occurredAt} ${method} ${path} status=${statusCode} requestId=${requestId}`,
      entry.error,
    );
  }
}

export function createConsoleErrorLogger(
  writer?: ConsoleErrorWriter,
): ConsoleErrorLogger {
  return new ConsoleErrorLogger(writer);
}

export { ConsoleErrorLogger as ConsoleErrorLoggerAdapter };
export default ConsoleErrorLogger;