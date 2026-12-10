import type { Server } from "node:http";
import { createApp } from "./app";
import { loadEnvironment, type AppEnvironment } from "./config/env";

type EnvironmentLoader = (source?: NodeJS.ProcessEnv) => AppEnvironment;

let runningServer: Server | undefined;

export function startServer(): Server {
  if (runningServer !== undefined) {
    return runningServer;
  }

  const environment = (loadEnvironment as unknown as EnvironmentLoader)(
    process.env,
  );
  const application = createApp();
  const server = application.listen(environment.port, environment.host);

  runningServer = server;

  server.once("listening", () => {
    console.log(
      `API de catálogo escuchando en http://${environment.host}:${environment.port} [${environment.nodeEnv}]`,
    );
  });

  server.once("error", (error: Error) => {
    runningServer = undefined;
    console.error("No fue posible iniciar el servidor HTTP", error);
  });

  return server;
}

export async function stopServer(): Promise<void> {
  const server = runningServer;
  if (server === undefined) {
    return;
  }

  runningServer = undefined;
  if (!server.listening) {
    return;
  }

  await new Promise<void>((resolve, reject) => {
    server.close((error?: Error) => {
      if (error !== undefined) {
        reject(error);
        return;
      }
      resolve();
    });
  });
}

const mainModulePath = require.main?.filename ?? "";
const startedFromMain = /(?:^|[\\/])main\.[jt]s$/.test(mainModulePath);

if (require.main === module || startedFromMain) {
  startServer();
}