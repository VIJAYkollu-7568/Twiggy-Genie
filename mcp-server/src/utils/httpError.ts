// Application error type with an HTTP status code for the Express layer.

export class HttpError extends Error {
  readonly statusCode: number

  constructor(statusCode: number, message: string) {
    super(message)
    this.name = 'HttpError'
    this.statusCode = statusCode
  }
}

export const unauthorized = (message: string): HttpError =>
  new HttpError(401, message)

export const notFound = (message = 'Resource not found'): HttpError =>
  new HttpError(404, message)
