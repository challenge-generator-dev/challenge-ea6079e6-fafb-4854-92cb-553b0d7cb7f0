export type NodeEnvironment = "development" | "test" | "production";
export type LogLevel = "debug" | "info" | "warn" | "error";

export interface AppEnvironment {
  readonly port: number;
  readonly host: string;
  readonly nodeEnv: NodeEnvironment;
  readonly logLevel: LogLevel;
}

export class EnvironmentValidationError extends Error {
  readonly variableName: string;

  constructor(variableName: string, reason: string) {
    super(`Configuración inválida para ${variableName}: ${reason}`);
    this.name = "EnvironmentValidationError";
    this.variableName = variableName;
  }
}

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = "127.0.0.1";
const DEFAULT_NODE_ENV: NodeEnvironment = "development";
const DEFAULT_LOG_LEVEL: LogLevel = "info";

function readText(source: NodeJS.ProcessEnv, name: string, fallback: string): string {
  const rawValue = source[name];
  if (rawValue === undefined || rawValue.trim() === "") {
    return fallback;
  }
  return rawValue.trim();
}

function readPort(source: NodeJS.ProcessEnv): number {
  const rawValue = source.PORT;
  if (rawValue === undefined || rawValue.trim() === "") {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new EnvironmentValidationError("PORT", "debe ser un entero entre 1 y 65535");
  }
  return port;
}

function readHost(source: NodeJS.ProcessEnv): string {
  const host = readText(source, "HOST", DEFAULT_HOST);
  if (host.length > 255 || /\s/.test(host)) {
    throw new EnvironmentValidationError("HOST", "debe ser un nombre de host o dirección válida");
  }
  return host;
}

function readNodeEnvironment(source: NodeJS.ProcessEnv): NodeEnvironment {
  const value = readText(source, "NODE_ENV", DEFAULT_NODE_ENV);
  if (value === "development" || value === "test" || value === "production") {
    return value;
  }
  throw new EnvironmentValidationError(
    "NODE_ENV",
    "debe ser development, test o production",
  );
}

function readLogLevel(source: NodeJS.ProcessEnv): LogLevel {
  const value = readText(source, "LOG_LEVEL", DEFAULT_LOG_LEVEL).toLowerCase();
  if (value === "debug" || value === "info" || value === "warn" || value === "error") {
    return value;
  }
  throw new EnvironmentValidationError(
    "LOG_LEVEL",
    "debe ser debug, info, warn o error",
  );
}

export function loadEnvironment(source: NodeJS.ProcessEnv = process.env): AppEnvironment {
  const environment: AppEnvironment = {
    port: readPort(source),
    host: readHost(source),
    nodeEnv: readNodeEnvironment(source),
    logLevel: readLogLevel(source),
  };

  return Object.freeze(environment);
}

export const loadEnv = loadEnvironment;
export const environment = loadEnvironment();
export const env = environment;
export const config = environment;

export default environment;