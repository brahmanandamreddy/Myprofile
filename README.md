# Bramhanandam Reddy – Portfolio

A personal portfolio built with **React**, **TypeScript**, and **Tailwind CSS** (Vite).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS

## MCP (Model Context Protocol)

Portfolio copy lives in `src/data/portfolio.json`. The same file is exposed to MCP clients (Cursor, Claude Desktop, etc.) via a small **stdio** server so assistants can read your resume as tools/resources without scraping the site.

**Run the server manually (blocks; used for debugging):**

```bash
npm run mcp
```

**Use with Cursor:** after `npm install`, open **Settings → MCP** (or **Tools & MCP**). This repo includes `.cursor/mcp.json`, which registers a server named `portfolio` that runs `mcp/portfolio-server.ts`. Enable it in the UI if needed, then reload the window.

**Capabilities:**

- **Resource** `portfolio://full` — full JSON for the portfolio.
- **Tool** `get_portfolio_section` — parameter `section`: `hero` | `summary` | `skillGroups` | `experience` | `projects` | `education` | `contact` | `all`.

Edit `src/data/portfolio.json` to update both the website and MCP output.
