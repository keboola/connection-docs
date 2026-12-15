# Data Apps screenshots (reference page)

No new capture plans: project 264's `docs-screenshots` branch has no Data Apps page, and a failed
deployment job can't be caused for a picture. The step "see the logs in the event log of the
deployment job" (`data-apps/reference.md`, Debugging app deployment) has no picture; a VERIFY
comment on the page says so.

## Removed

From `data-apps/reference.md`:

- `public/data-apps/proxy-wakeup.png`: a static "Starting your application..." page with nothing
  to click, showing another project's app and project IDs. The reference page now names it by its
  heading, "Starting" and the app's name (or "Starting your application"), taken from `spinner.gohtml`
  in the appsproxy templates of keboola/keboola-as-code.
- `public/data-apps/proxy-error-wakeing-up.png`: showed a 404 "not found in the stack" page, not
  the wakeup error the text describes, with an exception ID. The text now names the **Technical
  details** disclosure of the current apps proxy error page (keboola/keboola-as-code); a VERIFY
  comment asks to confirm it on the stacks and shoot it.
- `public/data-apps/job-error-log.png`: a 2023 job detail page in Chrome on another stack, with a
  token ID and workspace IDs. Its error lines are now a fenced block on the page.
