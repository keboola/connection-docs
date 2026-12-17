# AI section screenshots

Each JSON file here is the capture plan behind one ringed screenshot in `public/ai/`: a blue ring
on the control the step points to. Re-render from the plan when the UI changes; a step that fails
names the control that moved.

The MCP server page exists only in the production branch of project 264 (the development branch's
Developer settings lists only API tokens and SQL clients), so this plan opens the production
branch, read-only: it only loads the page.

| Plan | Output | Page |
|---|---|---|
| `mcp-server-settings.json` | `public/ai/mcp-server/mcp-server-settings.png` | `ai/mcp-server/index.mdx`, Remote Server Setup, step 1 |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/ai/shots/mcp-server-settings.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/mcp-server-settings
cp /tmp/keboola-clips/mcp-server-settings/ring-frames/g009.png public/ai/mcp-server/mcp-server-settings.png
```

`g009.png` is the frame where the ring is fully drawn. The plan runs at 900 px wide, because below
that the settings navigation folds into a dropdown and the MCP server entry drops out of frame. The
page has no token on it; open the frame before copying anyway.

## Removed

- `public/ai/mcp-server/mcp-claude-debug-error.gif` (and its twin under
  `src/content/docs/ai/mcp-server/`), from `ai/mcp-server/index.mdx`: a 9.5 MB demo clip of Claude
  Desktop and the 2024-25 Keboola dashboard. It showed a person's name and another stack's project,
  and the bullets above it already say what it showed.
