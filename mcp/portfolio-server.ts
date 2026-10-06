/**
 * Model Context Protocol (stdio) server exposing this portfolio to MCP clients (e.g. Cursor).
 * Do not write to stdout from this process — only stderr for logs.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

const __dirname = dirname(fileURLToPath(import.meta.url))
const portfolioPath = join(__dirname, '..', 'src', 'data', 'portfolio.json')
const portfolio = JSON.parse(readFileSync(portfolioPath, 'utf-8')) as Record<string, unknown>

const sectionSchema = z.enum([
  'hero',
  'summary',
  'skillGroups',
  'experience',
  'projects',
  'education',
  'contact',
  'all',
])

const server = new McpServer({
  name: 'bramha-portfolio',
  version: '1.0.0',
})

server.registerResource(
  'portfolio-full',
  'portfolio://full',
  {
    title: 'Full portfolio',
    description: 'Complete portfolio data as JSON (same source as the React site).',
    mimeType: 'application/json',
  },
  async () => ({
    contents: [
      {
        uri: 'portfolio://full',
        mimeType: 'application/json',
        text: JSON.stringify(portfolio, null, 2),
      },
    ],
  }),
)

server.registerTool(
  'get_portfolio_section',
  {
    description:
      'Read a section of Bramhanandam Reddy’s portfolio (resume data). Use "all" for the full JSON.',
    inputSchema: {
      section: sectionSchema.describe('Which section to return'),
    },
  },
  async ({ section }) => {
    let payload: unknown
    if (section === 'all') {
      payload = portfolio
    } else {
      payload = portfolio[section]
    }
    const text =
      payload === undefined
        ? 'Unknown section. Use: hero, summary, skillGroups, experience, projects, education, contact, all.'
        : JSON.stringify(payload, null, 2)

    return {
      content: [{ type: 'text' as const, text }],
    }
  },
)

async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error('Portfolio MCP server running on stdio')
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
