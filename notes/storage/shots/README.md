# Storage screenshots: capture plans

Each JSON file here is the capture plan behind one ringed screenshot in `public/storage/`: a blue
ring on the control the step tells the reader to click, on the whole screen at 760 px. When the
Storage UI changes, re-render from the plan instead of reshooting by hand. If a step fails, the
control it names has moved or been renamed: check the page text too.

| Plan | Output | Page |
|---|---|---|
| `manage-create-alias.json` | `public/storage/tables/manage-create-alias.png` | `storage/tables/manage.md`, Create an alias table, step 1 |
| `files-upload.json` | `public/storage/files/files-upload.png` | `storage/files/index.md`, Upload a file, step 1 |
| `files-download-file.json` | `public/storage/files/files-download-file.png` | `storage/files/index.md`, file row icons |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222, project 264), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/storage/shots/files-upload.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/files-upload
cp /tmp/keboola-clips/files-upload/ring-frames/g009.png public/storage/files/files-upload.png
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying: a page that had not
finished loading once gave a scrolled frame without the menu (2026-11-30); a second run fixed it.

At 760 px the Files list hides its Creator column, so no person names reach the frame; the masks
cover e-mail addresses, relative times and the expiry countdown. Read every frame before committing
(PRDCT-616).
