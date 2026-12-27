// Reads environment variables once; dotenv is loaded in server.ts before
// this module evaluates, so process.env is already populated.

const parsePort = (value: string | undefined): number => {
  const parsed = Number.parseInt(value ?? '4000', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 4000
}

export const env = {
  port: parsePort(process.env.PORT),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
} as const

export const isProduction = env.nodeEnv === 'production'
