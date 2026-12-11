# Kai screenshots: capture plans

Each JSON file here is the capture plan behind one ringed screenshot in `public/kai/`: a blue ring
on the control the step tells the reader to click, on the whole screen at 760 px. Re-render from
the plan when the UI changes; a step that fails names the control that moved.

The plans run in project 264, in the `docs-screenshots` development branch (434234). They open
the Kai panel and its Settings, then press Escape; nothing is saved.

| Plan | Output | Page |
|---|---|---|
| `kai-settings-tool-permissions.json` | `public/kai/kai-settings-tool-permissions.png` | `kai/settings.mdx`, Setting Permissions, From the Settings panel |
| `kai-settings-user-instructions.json` | `public/kai/kai-settings-user-instructions.png` | `kai/settings.mdx`, User-Level Instructions |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/kai/shots/kai-settings-tool-permissions.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/kai-settings-tool-permissions
cp /tmp/keboola-clips/kai-settings-tool-permissions/ring-frames/g009.png public/kai/kai-settings-tool-permissions.png
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying: the Kai panel's
suggestions name configurations, so check that none is in frame (the Settings view hides them).
On the Instructions tab, the field shows the shooting account's own saved instructions: it was empty
(0 / 4000) on 2026-12-09; if it is not, redact the text before copying.

## Removed

- `public/kai/Capabilities.gif` (and its twin `src/content/docs/kai/Capabilities.gif`) from
  `kai/use-cases.md`: a marketing animation ("What can Kai help you with?" cards), not a screen
  in the product, using the old term "extractors". The page's prompt list says the same.
- `src/content/docs/kai/kai-settings-tool-permissions.png`: unreferenced twin of the old shot,
  replaced in `public/kai/` by the ringed still.
