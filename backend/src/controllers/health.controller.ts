import type { Request, Response } from 'express'
import { env } from '../config/env.js'
import { getHealth } from '../services/health.service.js'
import { parseVerbose } from '../validators/health.validator.js'

/** GET /health — delegates validation to the validator and data to the service. */
export function health(_req: Request, res: Response): void {
  const verbose = parseVerbose(_req.query.verbose)
  const payload = getHealth(env.nodeEnv, verbose)
  res.status(200).json(payload)
}
