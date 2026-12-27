// Minimal leveled logger; avoids pulling a logging dependency into the
// free-tier footprint. Swap for pino/structured JSON when hosting requires it.

const timestamp = (): string => new Date().toISOString()

const write = (level: string, message: string, meta?: unknown): void => {
  const line = `[${timestamp()}] [${level}] [twiggy-genie-mcp] ${message}`
  if (meta === undefined) {
    console.log(line)
    return
  }
  console.log(line, JSON.stringify(meta))
}

export const logger = {
  info: (message: string, meta?: unknown) => write('INFO', message, meta),
  warn: (message: string, meta?: unknown) => write('WARN', message, meta),
  error: (message: string, meta?: unknown) => write('ERROR', message, meta),
}
