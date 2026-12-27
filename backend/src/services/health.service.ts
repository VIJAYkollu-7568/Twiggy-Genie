// Health service: the single place that builds health data. When the
// database phase lands, its connectivity check will live here too.

export interface HealthPayload {
  status: 'ok'
  service: string
  environment: string
  timestamp: string
  uptimeSeconds: number
}

export interface VerboseHealthPayload extends HealthPayload {
  nodeVersion: string
  memoryUsageMb: number
}

export function getHealth(
  environment: string,
  verbose: boolean
): HealthPayload | VerboseHealthPayload {
  const base: HealthPayload = {
    status: 'ok',
    service: 'twiggy-genie-api',
    environment,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
  }

  if (!verbose) return base

  const heapUsed = process.memoryUsage().heapUsed / 1024 / 1024
  return {
    ...base,
    nodeVersion: process.version,
    memoryUsageMb: Math.round(heapUsed * 100) / 100,
  }
}
