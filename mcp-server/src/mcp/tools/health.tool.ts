import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import type { AuthContext } from '../../middleware/authenticate.js'
import { backendGet } from '../../services/backendClient.js'
import { logger } from '../../utils/logger.js'

interface BackendHealth {
  status: string
  service: string
  environment: string
  timestamp: string
  uptimeSeconds: number
  nodeVersion?: string
  memoryUsageMb?: number
}

/**
 * Tool: get_health — reports backend service health by calling the backend's
 * own health endpoint. No business logic lives here.
 */
export function registerHealthTool(server: McpServer, auth: AuthContext): void {
  server.registerTool(
    'get_health',
    {
      title: 'Backend health',
      description:
        'Returns the Twiggy Genie backend service health (status, environment, uptime).',
      inputSchema: {},
    },
    async () => {
      try {
        const health = await backendGet<BackendHealth>(
          '/api/health?verbose=true'
        )
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(
                { ...health, servedFor: auth.subject },
                null,
                2
              ),
            },
          ],
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        logger.error('get_health tool failed', { message })
        // Graceful tool error: protocol-valid result the client can render.
        return {
          isError: true,
          content: [
            {
              type: 'text' as const,
              text: `Backend health unavailable: ${message}`,
            },
          ],
        }
      }
    }
  )
}
