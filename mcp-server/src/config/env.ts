// Reads environment variables once; dotenv is loaded in server.ts before
// this module evaluates, so process.env is already populated.

const parsePort = (value: string | undefined, fallback: number): number => {
  const parsed = Number.parseInt(value ?? String(fallback), 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

export const env = {
  port: parsePort(process.env.MCP_PORT, 4001),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  backendUrl: (process.env.BACKEND_URL ?? 'http://localhost:4000').replace(
    /\/$/,
    ''
  ),
  authToken: process.env.MCP_AUTH_TOKEN ?? '',
} as const

export const isProduction = env.nodeEnv === 'production'
