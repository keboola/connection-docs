# Storage clips and ringed screenshots: capture plans

Each JSON file here is the capture plan behind one clip or ringed screenshot in `public/storage/`.
When the Storage UI changes, re-render from the plan instead of reshooting by hand. If a step fails,
the control it names has moved or been renamed: check the page text too.

| Plan | Output | Page |
|---|---|---|
| `manage-create-alias.json` | `public/storage/tables/manage-create-alias.mp4` + `-poster.png` | `storage/tables/manage.md`, Create an alias table |
| `files-upload.json` | `public/storage/files/files-upload.mp4` + `-poster.png` | `storage/files/index.md`, Upload a file |
| `files-download-file.json` | `public/storage/files/files-download-file.png` (the held, ringed frame) | `storage/files/index.md`, file row icons |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222, project 264), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/storage/clips/files-upload.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/files-upload
bash <plugin>/skills/docs-clip/scripts/states-to-gif.sh public/storage/files/files-upload.mp4 30 "<the plan line ring-frames prints>"
```

At 760 px the Files list hides its Creator column, so no person names reach the frame; the masks
cover e-mail addresses and relative times. Read every frame before committing (PRDCT-616).
