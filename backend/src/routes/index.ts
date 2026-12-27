import { Router } from 'express'
import { healthRouter } from './health.routes.js'

// API router: feature routers are mounted here as phases land.
export const apiRouter = Router()

apiRouter.use(healthRouter)
