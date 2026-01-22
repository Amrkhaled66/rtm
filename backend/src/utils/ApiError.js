export class ApiError extends Error {
  statusCode;

  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ApiError";

    Error.captureStackTrace(this, this.constructor);
  }
}
