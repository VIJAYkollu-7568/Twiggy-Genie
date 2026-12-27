import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import type { AuthContext } from '../middleware/authenticate.js'
import { createMcpServer } from '../mcp/server.js'
import { HttpError, notFound } from '../utils/httpError.js'
import { logger } from '../utils/logger.js'

/**
 * Streamable HTTP transport endpoint at /mcp with stateful sessions:
 * - POST creates a session (initialize) or continues one via the
 *   mcp-session-id header.
 * - GET opens the SSE notification stream for an existing session.
 * - DELETE closes a session cleanly.
 */

const transports = new Map<string, StreamableHTTPServerTransport>()

/** Extracts the JSON payload from an SSE-framed response body. */
function ssePayload(content: string): string {
  const dataLines = content
    .split('\n')
    .filter((line) => line.startsWith('data:'))
    .map((line) => line.slice(5).trim())
  return dataLines.join('')
}


export const mcpRouter = Router()

mcpRouter.post('/', async (req, res, next) => {
  try {
    const sessionIdHeader = req.headers['mcp-session-id']
    if (typeof sessionIdHeader === 'string' && sessionIdHeader !== '') {
      const transport = transports.get(sessionIdHeader)
      if (!transport) {
        throw notFound('MCP session not found or already terminated')
      }
      await transport.handleRequest(req, res, req.body)
      return
    }

    const auth = (res.locals.auth ?? {
      subject: 'anonymous',
      scopes: ['mcp:read'],
    }) as AuthContext

    let sessionId = ''

    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: () => randomUUID(),
      onsessioninitialized: (initialized) => {
        sessionId = initialized
        transports.set(initialized, transport)
        logger.info('mcp session initialized', { sessionId })
      },
      onsessionclosed: (closed) => {
        transports.delete(closed)
        logger.info('mcp session closed', { sessionId: closed })
      },
    })

    // Session lifetime is managed by onsessioninitialized/onsessionclosed
    // and DELETE /mcp. Do NOT delete the map entry on response 'close':
    // Express fires it after every completed request, which would drop the
    // session immediately after initialize.

    const server = createMcpServer(auth)
    await server.connect(transport)
    await transport.handleRequest(req, res, req.body)
  } catch (error) {
    next(error)
  }
})

mcpRouter.get('/', (req, res, next) => {
  try {
    const sessionIdHeader = req.headers['mcp-session-id']
    if (typeof sessionIdHeader !== 'string' || sessionIdHeader === '') {
      throw new HttpError(405, 'Method Not Allowed: missing MCP session')
    }
    const transport = transports.get(sessionIdHeader)
    if (!transport) {
      throw notFound('MCP session not found or already terminated')
    }
    void transport.handleRequest(req, res)
  } catch (error) {
    next(error)
  }
})

mcpRouter.delete('/', async (req, res, next) => {
  try {
    const sessionIdHeader = req.headers['mcp-session-id']
    if (typeof sessionIdHeader === 'string' && sessionIdHeader !== '') {
      const transport = transports.get(sessionIdHeader)
      if (transport) {
        await transport.close()
        transports.delete(sessionIdHeader)
        logger.info('mcp session terminated by client', {
          sessionId: sessionIdHeader,
        })
      }
    }
    res.status(204).end()
  } catch (error) {
    next(error)
  }
})
