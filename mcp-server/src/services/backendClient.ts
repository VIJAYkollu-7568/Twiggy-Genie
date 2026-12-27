import { env } from '../config/env.js'
import { logger } from '../utils/logger.js'
import { HttpError } from '../utils/httpError.js'

/**
 * Thin HTTP client for the backend API — the single reuse point for MCP tools.
 * Business logic (restaurants, menus, carts, orders) lives only in the
 * backend; tools call these helpers instead of reimplementing anything.
 */

export interface BackendJsonOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  timeoutMs?: number
  accessToken?: string
}

export async function backendJson<T>(
  path: string,
  options: BackendJsonOptions = {}
): Promise<T> {
  const { method = 'GET', body, timeoutMs = 8000, accessToken } = options
  const url = `${env.backendUrl}${path}`

  try {
    const response = await fetch(url, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeoutMs),
    })

    const text = await response.text()
    let parsed: unknown = null
    if (text.length > 0) {
      try {
        parsed = JSON.parse(text)
      } catch {
        parsed = { raw: text }
      }
    }

    if (!response.ok) {
      const message =
        (parsed as { error?: { message?: string } })?.error?.message ??
        `backend responded with status ${response.status}`
      throw new HttpError(response.status, message)
    }

    return parsed as T
  } catch (error) {
    if (error instanceof HttpError) throw error
    logger.error('backend call failed', { url, method, error: String(error) })
    throw new HttpError(502, 'Backend service unavailable')
  }
}

/** Convenience wrapper used by tools for read-style endpoints. */
export function backendGet<T>(
  path: string,
  accessToken?: string
): Promise<T> {
  return backendJson<T>(path, { method: 'GET', accessToken })
}

/** Convenience wrapper used by tools for write-style endpoints. */
export function backendPost<T>(
  path: string,
  body: unknown,
  accessToken?: string
): Promise<T> {
  return backendJson<T>(path, { method: 'POST', body, accessToken })
}
