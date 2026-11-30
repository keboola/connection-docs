# Data Catalog screenshots

No capture plans yet. Every click task on `catalog/share-and-link.mdx` needs a ringed still, and none
could be taken on 2026-11-30:

- The `docs-screenshots` development branch (434234) of project 264 has no Data Catalog (the URL
  opens the dashboard), and its bucket page offers only **Export bucket** and **Delete bucket**, so
  **+ Create alias table** and the sharing controls are missing there too.
- In production, **Share bucket** is disabled for a project Admin without organization admin rights,
  and nothing is shared with or from project 264.

Each task that lost its picture has a `VERIFY(Nikita)` comment at the step saying which still it
needs: **Share bucket** (Share a bucket, step 1), the link control (Link a shared bucket, step 1),
**Edit Sharing** (Edit a shared bucket's metadata, step 3), the control that stops sharing (Stop
sharing a bucket, step 2) and **+ Create alias table** (Add tables to a shared bucket, step 1). They
need a user with the Share role or organization admin, and a second project that shares a bucket.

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
