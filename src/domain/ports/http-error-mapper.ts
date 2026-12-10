import { HttpProblem } from "../models/http-problem";

/**
 * Puerto que convierte cualquier error, conocido o desconocido, en un
 * problema HTTP publico sin exponer detalles internos.
 */
export interface HttpErrorMapper {
  map(error: unknown): HttpProblem;
  mapError(error: unknown): HttpProblem;
  toHttpProblem(error: unknown): HttpProblem;
  mapToHttpProblem(error: unknown): HttpProblem;
  mapToProblem(error: unknown): HttpProblem;
  mapErrorToHttpProblem(error: unknown): HttpProblem;
  handle(error: unknown): HttpProblem;
}

export type HttpErrorMapperPort = HttpErrorMapper;