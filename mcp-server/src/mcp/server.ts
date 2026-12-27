import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import type { AuthContext } from '../middleware/authenticate.js'
import { registerTools } from './tools/index.js'

/**
 * Builds a fresh McpServer per session. The authenticated client context is
 * threaded into tool registration so future scope checks happen per tool.
 */
export function createMcpServer(auth: AuthContext): McpServer {
  const server = new McpServer(
    { name: 'twiggy-genie-mcp', version: '0.1.0' },
    { capabilities: { tools: {} } }
  )

  registerTools(server, auth)
  return server
}
