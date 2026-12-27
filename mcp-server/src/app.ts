import express, { type Application } from 'express'
import { mcpRouter } from './routes/mcp.routes.js'
import { authenticate } from './middleware/authenticate.js'
import { requestLogger } from './middleware/requestLogger.js'
import { notFoundHandler } from './middleware/notFoundHandler.js'
import { errorHandler } from './middleware/errorHandler.js'

/** Builds the Express application without opening a port (testable). */
export function createApp(): Application {
  const app = express()

  app.use(express.json({ limit: '1mb' }))
  app.use(requestLogger)

  // Authentication integration point: every MCP transport request passes
  // through authenticate before reaching the Streamable HTTP handlers.
  app.use('/mcp', authenticate, mcpRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
