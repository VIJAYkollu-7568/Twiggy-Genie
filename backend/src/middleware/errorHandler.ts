import type { NextFunction, Request, Response } from 'express'
import { HttpError } from '../utils/httpError.js'
import { env } from '../config/env.js'

/**
 * Centralized error handler: converts thrown HttpErrors (and anything else)
 * into a consistent JSON error shape. Unknown errors never leak internals.
 */
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (error instanceof HttpError) {
    res.status(error.statusCode).json({
      error: { message: error.message, statusCode: error.statusCode },
    })
    return
  }

  console.error('[unhandled error]', error)
  res.status(500).json({
    error: {
      message: 'Internal server error',
      statusCode: 500,
      ...(env.nodeEnv === 'development' ? { detail: String(error) } : {}),
    },
  })
}
