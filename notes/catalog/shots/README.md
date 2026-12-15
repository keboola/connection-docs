# Data Catalog screenshots

Capture plans behind the ringed stills in `public/catalog/`:

| Plan | Output | Page |
|---|---|---|
| `catalog-create-alias-table.json` | `public/catalog/catalog-create-alias-table.png` | `catalog/share-and-link.mdx`, Add tables to a shared bucket, step 1 |

The plan opens a bucket page in the production branch of project 264 (read-only: it only loads the
page, nothing is clicked), because the development branch has no **Create alias table**. The
bucket is not shared; the button is the same on a shared bucket. Re-render from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/catalog/shots/catalog-create-alias-table.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/catalog-create-alias-table
cp /tmp/keboola-clips/catalog-create-alias-table/ring-frames/g009.png public/catalog/catalog-create-alias-table.png
```

`g009.png` is the frame where the ring is fully drawn; open it before copying.

Every other click task on `catalog/share-and-link.mdx` still needs a ringed still. None could be
taken on 2026-11-30:

- The `docs-screenshots` development branch (434234) of project 264 has no Data Catalog (the URL
  opens the dashboard), and its bucket page offers only **Export bucket** and **Delete bucket**, so
  **+ Create alias table** and the sharing controls are missing there too (the production branch
  has **Create alias table**, shot above).
- In production, **Share bucket** is disabled for a project Admin without organization admin rights,
  and nothing is shared with or from project 264.

Each task that lost its picture has a `VERIFY(Nikita)` comment at the step saying which still it
needs: **Share bucket** (Share a bucket, step 1), the link control (Link a shared bucket, step 1),
**Edit Sharing** (Edit a shared bucket's metadata, step 3) and the control that stops sharing (Stop
sharing a bucket, step 2). They need a user with the Share role or organization admin, and a second project that shares a bucket.

When they are taken, put the plans here as in `notes/workspace/shots/` (viewport 760, ring on the
control, `hideAvatars`, names redacted by CSS, never named in a mask).

The two diagrams on `catalog/multi-project/index.md` stay; they label boxes "Extractor" and "Writer"
and should be redrawn as SVG with today's names (VERIFY on the page).

## Removed (2026-11-30)

Each file was removed from `public/catalog/` together with its byte-identical copy under
`src/content/docs/catalog/`. All 14 showed the 2019 to 2020 UI (top bar, Orchestrations tab,
Shared with you tabs, card list) with a photo avatar in the top bar.

- `catalog-1.png` → Share bucket start; old UI; reshoot blocked (see above); VERIFY left.
- `catalog-2.png` → Share existing bucket option, named in bold in the step.
- `catalog-3.png` → share form; step 2 lists its fields.
- `catalog-4.png` → result card that no longer exists; the Check tab says it.
- `catalog-5.png` → Edit Sharing; also showed a person's name and photo; reshoot blocked; VERIFY left.
- `catalog-6.png` → Select tables option, named in bold in the step.
- `catalog-7.png` → table picker; relative times.
- `catalog-8.png` → form; step 3 lists its fields.
- `catalog-9.png` → 2020 Storage bucket page as the result; the Check tab covers it.
- `catalog-10.png` → link start; reshoot blocked; VERIFY left.
- `catalog-11.png` → link dialog; step 3 names the name field and **Link**.
- `catalog-12.png` → result card UI gone; the Check tab covers it.
- `catalog-13.png` → a bucket owner's name and photo; the sentence above it covers the content.
- `catalog-14.png` → stop sharing; reshoot blocked; VERIFY left.
