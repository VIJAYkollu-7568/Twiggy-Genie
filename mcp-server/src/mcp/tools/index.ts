import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import type { AuthContext } from '../../middleware/authenticate.js'
import { registerHealthTool } from './health.tool.js'

/**
 * Tool registry. Commerce tools (search_restaurants, get_menu, cart and order
 * operations) will be added here as backend endpoints land; every one of them
 * must delegate to src/services/backendClient.ts instead of implementing
 * business rules locally.
 */
export function registerTools(server: McpServer, auth: AuthContext): void {
  registerHealthTool(server, auth)
}
