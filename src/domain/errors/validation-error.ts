import { FieldError } from "../models/http-problem";

const DEFAULT_VALIDATION_MESSAGE = "La solicitud contiene datos inválidos";

/**
 * Error de dominio producido cuando una entrada no cumple las reglas públicas
 * del contrato. Conserva exclusivamente detalles seguros por campo.
 */
export class ValidationError extends Error {
  readonly code = "VALIDATION_ERROR";
  readonly status = 400;
  readonly details: FieldError[];

  constructor(details: readonly FieldError[], message?: string);
  constructor(message: string, details?: readonly FieldError[]);
  constructor(
    messageOrDetails: string | readonly FieldError[] = DEFAULT_VALIDATION_MESSAGE,
    detailsOrMessage: readonly FieldError[] | string = [],
  ) {
    const message =
      typeof messageOrDetails === "string"
        ? messageOrDetails
        : typeof detailsOrMessage === "string"
          ? detailsOrMessage
          : DEFAULT_VALIDATION_MESSAGE;

    const rawDetails = Array.isArray(messageOrDetails)
      ? messageOrDetails
      : Array.isArray(detailsOrMessage)
        ? detailsOrMessage
        : [];

    super(message);

    this.name = "ValidationError";
    this.details = rawDetails
      .filter(
        (detail): detail is FieldError =>
          typeof detail === "object" &&
          detail !== null &&
          typeof detail.field === "string" &&
          typeof detail.message === "string",
      )
      .map((detail) => ({
        field: detail.field,
        message: detail.message,
      }));

    Object.setPrototypeOf(this, new.target.prototype);
  }
}