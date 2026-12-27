import 'dotenv/config'
import { createApp } from './app.js'
import { env } from './config/env.js'
import { logger } from './utils/logger.js'

const app = createApp()

const server = app.listen(env.port, () => {
  logger.info('mcp server listening', {
    url: `http://localhost:${env.port}/mcp`,
    backendUrl: env.backendUrl,
    auth: env.authToken === '' ? 'disabled' : 'bearer-token',
    environment: env.nodeEnv,
  })
})

const shutdown = (signal: string): void => {
  logger.info('shutting down', { signal })
  server.close(() => process.exit(0))
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
