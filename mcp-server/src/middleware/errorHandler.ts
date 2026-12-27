import type { NextFunction, Request, Response } from 'express'
import { HttpError } from '../utils/httpError.js'
import { logger } from '../utils/logger.js'
import { env } from '../config/env.js'

/** Centralized error handling with the same JSON shape as the backend. */
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (error instanceof HttpError) {
    logger.warn('handled request error', {
      statusCode: error.statusCode,
      message: error.message,
    })
    res.status(error.statusCode).json({
      error: { message: error.message, statusCode: error.statusCode },
    })
    return
  }

  logger.error('unhandled request error', { error: String(error) })
  res.status(500).json({
    error: {
      message: 'Internal server error',
      statusCode: 500,
      ...(env.nodeEnv === 'development' ? { detail: String(error) } : {}),
    },
  })
}
