import { badRequest } from '../utils/httpError.js'

/**
 * Validates the optional ?verbose=true query flag for the health endpoint.
 * Returns the normalized boolean so controllers stay free of parsing logic.
 */
export function parseVerbose(value: unknown): boolean {
  if (value === undefined) return false
  if (typeof value !== 'string') {
    throw badRequest('verbose must be a query string value')
  }
  const normalized = value.toLowerCase()
  if (normalized !== 'true' && normalized !== 'false') {
    throw badRequest('verbose must be either true or false')
  }
  return normalized === 'true'
}
