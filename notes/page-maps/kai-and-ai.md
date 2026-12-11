# Kai and AI: page map

Draft for owner approval, 2026-11-27. Stage: structure only. Covers the AI nav group: `ai/` (5 pages) and `kai/` (8 pages).

Evidence: the `docs-diataxis-check` script (13 pages, 10 FAIL, 43 WARN, 6 EVIDENCE), the `diataxis-checker` agent (four pages read as mixed: MCP Server, Kai Settings, Semantic Layer, Getting Started with Kai; Kai Pricing at the margin), and the closed MCP split, #1074. That PR was closed on 2026-11-24 as stale against the August restructuring, with a note that the split would be redone on current main. Its page map is reused here.


**Refreshed 2026-12-09 against main `a049cb8d1`.** The script now reads 13 pages, 8 FAIL, 42 WARN, 6 EVIDENCE. What changed since 2026-11-27:

- `ai/mcp-server` and `kai/settings` now declare How-to and have a Before you start box and Check tabs (T4/T5), which is why they grew. Both are still the mixed pages this map splits; the marker goes to the how-to half when they are split.
- A new Data Apps page, `data-apps/kai-chat`, covers putting a Kai chat into an app. It stays in Data Apps; the Kai overview and the proposed chat reference should link it.
- **Open PRs on these pages:** #1119 removes the AI rules page (Q4); #1094 flips developers.keboola.com links on `ai/ai-kit`; #1300 edits `data-apps/build-locally`, which Q1 counts as one of the four client-setup copies.

## Current pages

| Page | Lines | Reads as | Problem |
|---|---|---|---|
| `ai/` | 68 | explanation | One line per feature; nothing helps a reader choose between Kai, MCP Server, AI Kit and the CLI; doesn't list "Use these docs with your AI agent" |
| `ai/mcp-server/` | 625 | mixed (all four smells) | What it is + setup for 6 clients + tool and header reference + running it locally + SDK use; "the rest of this page is for developers" divider |
| `ai/semantic-layer/` | 213 | mixed | Concept + four build routes (Kai, UI, CLI, AI Kit) + MCP tools table |
| `ai/ai-kit/` | 151 | reference + install how-to | Declared explanation; it's a plugin catalogue with an install command |
| `ai/docs-for-agents/` | 87 | how-to | Fine |
| `kai/` | 70 | explanation | Map is five bare links, Pricing missing; enablement steps repeated from Getting Started |
| `kai/getting-started/` | 273 | mixed | A chat user guide: steps + control tables + concepts (compaction, contextual awareness); its "Usage and Limits" repeats Pricing |
| `kai/settings/` | 360 | mixed | Setting steps + skills and instructions concepts + three separate limits blocks + API calls |
| `kai/pricing/` | 169 | explanation + short how-to | How Kai is billed + setting spend limits |
| `kai/use-cases/` | 139 | reference (prompt catalogue) | Ends in tips that repeat Best Practices |
| `kai/best-practices/` | 91 | explanation | Fine; example prompts and secrets advice also appear on two other pages |
| `kai/security-and-privacy/` | 77 | reference (fact sheet) | Carries "Security best practices" advice mid-page |
| `kai/python-client/` | 168 | how-to | Fine; also covers the `kai` CLI and Claude Code use |

Repeated across the Kai pages: example prompts (getting-started, use-cases, best-practices), "don't type secrets in chat" (getting-started, best-practices, security-and-privacy), enabling Kai (index, getting-started).

## Proposed pages

| # | Type | Title (reader's words) | Slug | Content | `redirect_from` |
|---|---|---|---|---|---|
| 1 | explanation | AI in Keboola: Kai, MCP server, AI Kit and the CLI | `ai` | Current overview + a short "which one fits" comparison (in the project / from your own AI client / from your coding agent / from a terminal); lists every AI page | none |
| 2 | explanation | Keboola MCP server: what it is and how it connects | `ai/mcp-server` | What it is, hosting and OAuth, transports, development-branch behaviour, use cases; a "This section" map | none |
| 3 | how-to | Connect Claude, ChatGPT, Cursor or VS Code to Keboola (MCP) | `ai/mcp-server/connect` (new, `.mdx`) | Remote setup, choosing projects, per-client setup in `<Tabs syncKey="client">`, programmatic (SDK) connection behind an on-page "more technical" note | none (new; keep a `## Remote server setup` heading so external `#remote-server-setup` links still land) |
| 4 | reference | MCP server tools and access restrictions | `ai/mcp-server/tools` (new) | Available tools, restricting tool access, authorization headers, filter behaviour, read-only tools, examples; the semantic-layer MCP tools table from #6 | none (new) |
| 5 | how-to | Run the MCP server yourself (Docker or uv) | `ai/mcp-server/self-hosted` (new) | Docker, uv, signing in to a local server, migrating from a Storage token, pointing a client at localhost | none (new) |
| 6 | explanation | Semantic layer: give AI a shared meaning for your data | `ai/semantic-layer` | Why, core concepts, how assistants use it, example prompts | none |
| 7 | how-to | Build a semantic model with Kai, the UI, the CLI or AI Kit | `ai/semantic-layer/build` (new) | The four build routes as `<Tabs syncKey="route">` | none (new; anchors `#building-a-semantic-model`, `#with-kai` etc. repointed) |
| 8 | reference | AI Kit plugins for Claude Code and other coding agents | `ai/ai-kit` | Install command, one section per plugin; "Best practices" (two-PR workflow) moves to the Component Developer plugin entry | none |
| 9 | how-to | Use these docs with your AI agent | `ai/docs-for-agents` | Current page | none |
| 10 | explanation | Kai, the AI assistant in your project | `kai` | What Kai does, why, Kai vs MCP server, a one-line map of every Kai page (Pricing included); enablement moves to #11 | none |
| 11 | tutorial | Your first conversation with Kai | `kai/getting-started` | Enable and open Kai, ask, approve an action, try plan mode, answer Kai's question: one path | none |
| 12 | reference | Kai chat controls, slash commands and file attachments | `kai/chat` (new) | Panel header, controls below the message box, attaching files, slash commands, compaction, contextual awareness | none (new; anchors `getting-started/#slash-commands`, `#chat-controls`, `#attaching-files` repointed) |
| 13 | how-to | Configure Kai: permissions, instructions, context files, skills and spend limits | `kai/settings` | Every setting step, including the spend-limit steps from Pricing and managing files through the API or CLI | none |
| 14 | explanation | How Kai uses instructions, context files and skills | `kai/settings/how-it-works` (new) | How instructions are applied, what a skill is, progressive disclosure, what to write a skill for, writing descriptions | none (new) |
| 15 | explanation | How Kai is billed | `kai/pricing` | Billing, what one PPU buys, the free allowance, tracking spend, the hierarchy of limits; the "set a limit" steps move to #13 | none |
| 16 | reference | Example prompts for Kai | `kai/use-cases` | Current catalogue + the prompts now on Getting Started and Best Practices (one copy) | none |
| 17 | explanation | Write good prompts and work safely with Kai | `kai/best-practices` | Current page + the security advice from #18 (one copy); the weak/strong prompt tips from #16 | none |
| 18 | reference | Kai security and data privacy | `kai/security-and-privacy` | Current fact sheet without the advice section | none |
| 19 | how-to | Call Kai from code: the Python client and CLI | `kai/python-client` | Current page | none |

New pages: 3, 4, 5, 7, 12, 14. No slug dies, so no `redirect_from`. Content that moves inside the section: spend-limit steps (Pricing → Settings), prompts (Getting Started, Best Practices → Use cases), security advice (Security → Best Practices), enablement (Kai overview → Getting Started), Usage and Limits on Getting Started (deleted, it repeats Pricing; the page links #15).

**Before splitting MCP:** `keboola/mcp-server`'s README linked `help.keboola.com/ai/mcp-server/#remote-server-setup` when #1074 was written. Re-run `gh search code "help.keboola.com/ai/mcp-server" --owner keboola` and keep compatible headings or open one-line PRs there.

## Nav, after

```
AI
  Overview                          (1)
  Kai
    What Kai is                     (10)
    First conversation              (11)
    Chat controls                   (12)
    Example prompts                 (16)
    Good prompts and safety         (17)
    Configure Kai                   (13)
      How instructions and skills work (14)
    Billing                         (15)
    Security and privacy            (18)
    Python client and CLI           (19)
  MCP server                        (2)
    Connect a client                (3)
    Tools                           (4)
    Run it yourself                 (5)
  Semantic layer                    (6)
    Build a model                   (7)
  AI Kit                            (8)
  Use these docs with your AI agent (9)
```

## Reading order (`Next` chain)

1 → 10 → 11 → 12 → 16 → 17 → 13 → 14 → 15 → 18 → 19 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9

## Open questions for the owner

- **Q1. One "connect your AI client" page, or one per tool?** Per-client setup (Claude Code, Claude Desktop, Cursor, VS Code, ChatGPT) is written four times: MCP Server, `cli/for-agents`, `data-apps/build-locally` and AI Kit installation. Options: (a) one how-to, "Connect your AI client to Keboola", with tabs per client and per tool, and the four pages link to it; (b) keep each tool's setup on its own page (this map's default for MCP, #3); (c) (b) now, (a) after the CLI and Apps pages are reworked. This spans three sections; I'd go with (c).
- **Q2. Where does Kai's spend-limit setup live?** This map moves it from Pricing into Settings (#13), so Pricing is pure explanation. The alternative is to keep a short how-to tail on Pricing. Management's Project limits also lists the Kai rate (Management Q5).
- **Q3. Is splitting Getting Started into a tutorial (#11) and a reference (#12) right?** The page today is a guide to the chat panel. The alternative is one how-to page, "Use the Kai chat", with the control tables at the end. A tutorial needs a fixed scenario in the demo project, so it costs more to write. I'd split it.
- **Q4. AI rules.** Same as Management Q1: the setting sits in Project settings; the AI overview should link it either way.

## For later stages

- MCP Server opens with a Storage-token removal notice dated 1 December 2026. After that date it's history: move it to the self-hosted page's migration section or delete it (accuracy stage, `VERIFY` the date with the MCP owner).
- Semantic Layer is in beta and carries a `VERIFY` comment above its lede.
- Kai Pricing opens with a general-availability note from 15 September 2026; move it below the lede.
