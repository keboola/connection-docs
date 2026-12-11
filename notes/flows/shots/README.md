# Flows screenshots: capture plans

Each JSON file here is the capture plan behind one ringed screenshot in `public/flows/`: a blue ring
on the control the step tells the reader to click, on the whole screen at 760 px. When the UI
changes, re-render from the plan instead of reshooting by hand. If a step fails, the control it
names has moved or been renamed: check the page text too.

The plans run in project 264, in the `docs-screenshots` development branch (434234), on the
legacy flow `Flow [ECOMMERCE] /Q47myUx6` (7797761). They only open pages, tabs and the task panel;
nothing is saved or run.

| Plan | Output | Page |
|---|---|---|
| `flows-legacy-open-flow.json` | `public/flows/legacy-flows-list.png` | `flows/flows-legacy/index.mdx`, Access the Legacy Flow Builder |
| `flows-legacy-task-parameters.json` | `public/flows/task-parameters.png` | `flows/flows-legacy/index.mdx`, Control Task Execution, Set advanced parameters |
| `flows-legacy-schedules.json` | `public/flows/set-schedule.png` | `flows/flows-legacy/index.mdx`, Schedule and Automate |
| `flows-legacy-all-runs.json` | `public/flows/legacy-all-runs.png` | `flows/flows-legacy/index.mdx`, Check Run History |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/flows/shots/flows-legacy-schedules.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/flows-legacy-schedules
cp /tmp/keboola-clips/flows-legacy-schedules/ring-frames/g009.png public/flows/set-schedule.png
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying.

Notes from the 2026-11-30 run:

- The Legacy Flows list shows a person's name under **Last Change**. The list plan replaces it by
  CSS (`redact`, the element after the date) with "Keboola User"; the repo is public, so no name
  goes into a plan.
- Both legacy flows in 264 are migrated to Conditional Flows. On their **Schedules** tab the
  **Create Schedule** button is greyed out, so the ring is on the **Schedules** tab rather than on
  a button that looks disabled. Ring **Create Schedule** once a flow shows it enabled.
- The task panel opens over the top of the page (the script warns that it reaches above the top
  crop); its header and every control stay in the frame.

No picture yet, with the reason in a VERIFY comment on the page: **Build the Flow** (an empty new
flow with **Select first step**). Project 264 has no **Create Flow** on the Legacy Flows list, so
the screen can't be reached without creating a flow.

## Removed

- `public/flows/build-flow.png` (and its twin under `src/content/docs/flows/`): a 2024-25 empty new
  flow with a red arrow. Nobody can reach that screen in 264 today; the step text stays, with a
  VERIFY comment.
- `public/flows/add-transformation.png` (and its twin): an example finished flow ("may look
  something like this") in the old step style. Decorative; the sentence pointing at it went too.
- `src/content/docs/flows/task-parameters.png` and `src/content/docs/flows/set-schedule.png`:
  unreferenced twins of the old shots, replaced in `public/flows/` by ringed stills.
- `flows/flows-legacy/index.mdx` no longer uses `/getting-started/automate/automate1.png` (Create
  Flow on the old list), so no page references it now. The file is left in place for the Getting
  Started pass to delete (it belongs to that section); check with `media-inventory.mjs --dist`.
