import type { NextFunction, Request, Response } from 'express'
import { notFound } from '../utils/httpError.js'

/** 404 handler for unmatched routes; forwards to the error middleware. */
export function notFoundHandler(
  _req: Request,
  _res: Response,
  next: NextFunction
): void {
  next(notFound('Route not found'))
}
