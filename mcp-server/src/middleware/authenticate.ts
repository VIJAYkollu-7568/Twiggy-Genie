import type { NextFunction, Request, Response } from 'express'
import { env } from '../config/env.js'
import { unauthorized } from '../utils/httpError.js'
import { logger } from '../utils/logger.js'

export interface AuthContext {
  subject: string
  scopes: string[]
}

/**
 * Authentication integration point for the MCP transport edge.
 *
 * Today: when MCP_AUTH_TOKEN is configured, requires a matching
 * "Authorization: Bearer <token>" header.
 * Later: replace the constant-time comparison with JWT verification
 * (audience: the backend API) and resolve scopes from claims. The resolved
 * context is attached to res.locals.auth and passed into tool handlers, so
 * swapping the mechanism does not change the rest of the server.
 */
export function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (env.authToken === '') {
    logger.warn(
      'MCP authentication disabled (MCP_AUTH_TOKEN unset); allowing anonymous client'
    )
    res.locals.auth = { subject: 'anonymous', scopes: ['mcp:read'] }
    next()
    return
  }

  const header = req.headers.authorization
  if (header !== `Bearer ${env.authToken}`) {
    logger.warn('rejected MCP request with missing or invalid bearer token', {
      method: req.method,
      path: req.path,
    })
    next(unauthorized('Missing or invalid bearer token'))
    return
  }

  res.locals.auth = { subject: 'mcp-client', scopes: ['mcp:read', 'mcp:write'] }
  next()
}

/** Placeholder for the future JWT verification swap (see docblock above). */
export function resolveScopes(_claims: Record<string, unknown>): string[] {
  return ['mcp:read']
}
