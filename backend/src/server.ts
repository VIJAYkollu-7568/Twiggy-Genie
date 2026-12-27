import 'dotenv/config'
import { createApp } from './app.js'
import { env } from './config/env.js'

const app = createApp()

const server = app.listen(env.port, () => {
  console.log(
    `[twiggy-genie-api] listening on http://localhost:${env.port} (${env.nodeEnv})`
  )
})

const shutdown = (signal: string): void => {
  console.log(`[twiggy-genie-api] received ${signal}, shutting down`)
  server.close(() => process.exit(0))
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
