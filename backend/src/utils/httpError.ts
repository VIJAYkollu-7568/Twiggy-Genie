// Application error type with an HTTP status code. Thrown anywhere in the
// request pipeline and normalized by the centralized error middleware.

export class HttpError extends Error {
  readonly statusCode: number

  constructor(statusCode: number, message: string) {
    super(message)
    this.name = 'HttpError'
    this.statusCode = statusCode
  }
}

export const badRequest = (message: string): HttpError =>
  new HttpError(400, message)

export const notFound = (message = 'Resource not found'): HttpError =>
  new HttpError(404, message)
