---
title: Troubleshooting
lastUpdated: 2026-12-15
slug: 'data-apps/troubleshooting'
description: "What to do when a Keboola app doesn't start, doesn't behave, or won't let people in: where the evidence is, the usual causes, and the fix for each."
---

Most app problems fall into a handful of patterns. Find where the evidence is first, then your symptom below.

## Where to look

- **The deployment job.** Every **Deploy** and **Redeploy** runs as a job, and its event log keeps the container output from the start attempt, including the runtime's own `[ERROR]` lines. Open it from the app's **All Runs** tab or from **Jobs**.
- **Terminal Logs**, the app's tab: stdout and stderr while the app runs. Keboola keeps them only while the app is running.
- **From a terminal**, if you use the [Keboola CLI](/cli/):

  ```bash
  kbagent data-app runs --project <alias> --app-id <app id>
  kbagent data-app logs --project <alias> --app-id <app id>
  ```

  The first lists recent start attempts with their outcome; the second tails the container log. `<alias>` is the name you gave the project when you [connected it](/cli/concepts/#connections-and-config); `<app id>` is the numeric **App ID** from the **App Info** panel on the app's page.
- **Kai**, for an app it built: ask it why the app isn't running. It reads the same logs.

## The app doesn't start

| What you see | Why | Fix |
|---|---|---|
| **This app is not running** (see [Sleeping and waking](#sleeping-and-waking)) right after a deploy, the run lasted about a second, and the log says `App must have keboola-config/nginx/ directory` (or `supervisord/`) | The repository lacks the `keboola-config/` folder, or part of it, so the container exits at once. This is the most common start failure we measure on customer stacks. | Add the folder; the app-building skill's [reference](https://github.com/keboola/ai-kit/blob/main/plugins/dataapp-developer/skills/dataapp-development/references/python-js-apps.md) lists what goes in it and explains every line. Then check the repository before deploying again: `kbagent data-app validate-repo --git-repo https://github.com/<owner>/<repo> --git-branch main --type python-js`. |
| `fatal: Authentication failed` in the job log | Keboola couldn't clone the repository: the access token or SSH key for a private repository is missing, wrong, or expired. | Open **Git Repository** on the app, update **Username** and **Access Token** or the **SSH Private Key**, and redeploy. Or run `kbagent data-app git-change` with the new token or key ([how](/data-apps/operate/#change-the-repository-branch-or-sign-in)). For a Keboola-managed repository this shouldn't happen; redeploy, and if it repeats, report it with the job ID. If you moved the app to your own repository, the managed repository's tokens no longer work: see [Move the app to your own repository](/data-apps/operate/#move-the-app-to-your-own-repository). |
| The app starts and stops in a loop | The supervisord program can't start the process: a relative path where a full `/app/...` path is needed, a Python command without `uv run`, a `setup.sh` committed without the executable bit, or a `[program:nginx]` entry the image already provides. | Fix the config; the skill's [reference](https://github.com/keboola/ai-kit/blob/main/plugins/dataapp-developer/skills/dataapp-development/references/python-js-apps.md) spells out each rule and the reasoning behind it. |
| The install step fails | No `pyproject.toml` or `package.json` where `setup.sh` runs, or `pip install` in `setup.sh`; the image blocks bare `pip` (`externally-managed-environment`). | Commit the manifest; use `uv sync` or `npm install --omit=dev`. |
| The deploy job fails on a package conflict | Two dependencies want incompatible versions, or an unpinned package moved. | Pin versions. Streamlit apps: [Lock package versions](/data-apps/streamlit/lock-version/). |

<!-- One failed deploy turns waking off at once when the app was stopped or sleeping: checked 2026-10-08 in project 264, see the note under Stop, start, sleep in operate.md. -->

## The app runs but misbehaves

| What you see | Why | Fix |
|---|---|---|
| `Cannot POST /`, "Method Not Allowed", or a blank page on first open | Keboola checks the app with a POST to `/`, and the root route only accepts GET. | Accept POST on `/`: Flask `methods=["GET", "POST"]`, Express `app.all('/')`. Streamlit handles it on its own. |
| Works locally, not in Keboola | The port in nginx's `proxy_pass` doesn't match the port the app listens on, or the app binds an interface nginx can't reach. | Make the ports match and listen on `127.0.0.1` or all interfaces. |
| A streaming response arrives all at once | nginx buffers the whole response before forwarding it. | `proxy_buffering off; proxy_cache off; proxy_request_buffering off;` in that `location` block. |
| The page loads but never updates | The WebSocket handshake isn't upgraded. | Add the WebSocket upgrade directives to that `location` block; the skill's [nginx reference](https://github.com/keboola/ai-kit/blob/main/plugins/dataapp-developer/skills/dataapp-development/references/python-js-apps.md) has the snippet. |
| An environment variable is undefined | The secret isn't in the app's configuration, or you're using the wrong name. | Add it; `#my-key` becomes `MY_KEY`. See [Secrets](/data-apps/reference/#secrets). |
| A bundled frontend serves stale or missing files | The build output isn't committed. | Build locally and commit the output; Keboola installs dependencies, it doesn't run your build. |
| The app loads, but every query comes back empty, and the logs look clean | Storage Access is off, so Keboola never injects `WORKSPACE_ID`, `QUERY_SERVICE_URL` and `KBC_WORKSPACE_MANIFEST_PATH`. The app deploys and reports running while serving no data. | Turn on **Storage Access** for the app and redeploy. It also has to be enabled for the project first, under **Project Settings > Features**. See [Data access](/data-apps/reference/#data-access). |
| Storage Access is on, but the app still has no `WORKSPACE_ID` | The app was created with `kbagent data-app create --use-managed-git-repo`, which leaves out the repository block Keboola needs to attach a workspace, and `kbagent data-app deploy` in 0.95.0 and earlier doesn't add it. | Add the block and deploy again, as in [If the app can't read Storage](/data-apps/build-locally/#if-the-app-cant-read-storage). |
| Every data load fails with `Query Service: Promise.withResolvers is not a function` | The app uses a newer `@keboola/api-client` than the app runtime's Node.js 20 can run. Version 39.0.0 calls `Promise.withResolvers`, which Node.js 20 doesn't have; the setup log shows the runtime's Node.js version. | Pin `@keboola/api-client` to the version in the `dataapp-developer` template, `^27.0.0`, then push and redeploy. |
| `git push` or `git clone` of a Keboola-managed repository fails with `Repository not found` | Git sent a stored login for that host, from its credential helper, instead of the app's token. | Run the command with the helper cleared, `git -c credential.helper= push <https-url> HEAD:main`, and give the token as the password when Git asks. See [From a terminal](/data-apps/build-locally/#from-a-terminal). |
| A Streamlit app shows an error in the browser, but the logs are empty | Streamlit renders uncaught exceptions in the page and doesn't write them to stderr. | Wrap your entry point so exceptions are logged to stderr before Streamlit shows them. |

<!-- Promise.withResolvers row verified 2026-09-23 in project 264: the runtime's setup log says node v20.19.2; draft 74021870 with @keboola/api-client 39.0.0 failed every refresh, app 74021867 with 27.0.0 (the template's ^27.0.0) loaded its data. Both versions declare engines node 24.x. VERIFY(Michal Ševčík): whether the Python/JS runtime moves to Node.js 24 (AJDA-3318), which would retire this row. -->

## Sign-in problems

- **Basic (Password):** once the app is deployed, copy the password from the **Password** field in the **App access** card on the app's **Overview** tab, or click **Open** in the header of its configuration page and copy it from the dialog. If the card asks you to start or redeploy the app instead, do that first; it generates the password.
- **OIDC:** the Google, Entra, Okta and Auth0 tabs on [Authentication](/data-apps/authentication/) each end with an "If sign-in fails" list covering that provider's error texts, redirect-URI mismatches, and audience settings.
- **Access denied (403) after a successful sign-in:** the app has **Allowed Roles** set, and the user passed the provider but not the group check. The page says which check failed. "Your identity provider did not send any groups for your account" means the `groups` claim is missing: set it up in the provider as in [Limit sign-in to groups](/data-apps/authentication/#limit-sign-in-to-groups-allowed-roles). An Entra ID user in more than 200 groups gets no claim at all, too. "Your account is not in a group that is allowed to open this application" means the claim has none of the listed values: compare the user's groups with the field. Spelling and case must match, and Entra ID needs group object IDs, not names. Azure OIDC, Okta and Generic OIDC have the field; Google SSO and Auth0 don't. An older Auth0 app can still have a list of allowed groups in its configuration. It then denies everyone, because Auth0 never sends groups. The form still shows them under **Allowed Roles**: remove them, save, and redeploy. Details are in the Auth0 tab under [Set up your identity provider](/data-apps/authentication/#step-2--set-up-your-identity-provider).
- **GitHub, GitLab, JumpCloud:** each has its own required fields and its own optional restrictions, which are the first thing to check when the right person is turned away. GitHub filters by organization, team, repository and allowed users; GitLab by group and project; JumpCloud by allowed roles. All three are in their sections of [Authentication](/data-apps/authentication/).
- **Nobody can get in after you changed the authentication settings:** the change takes effect on the next start. Click **Redeploy** (running app) or **Start** (stopped or sleeping app).

## Sleeping and waking

An idle app suspends after its inactivity timeout. The next visit wakes it and shows a page headed **Starting** and the app's name (or **Starting your application**) for a moment. If waking fails, an error page appears instead, with an exception ID. If it has a **Technical details** section, open it to see the reason. Details and the timeout setting: [Sleep and resume](/data-apps/reference/#sleep-and-resume).
<!-- VERIFY(Nikita): the text matches the Reference page (the appsproxy templates in keboola/keboola-as-code: spinner.gohtml for the starting page; error.gohtml always shows the exception ID and has a Technical details disclosure only when there are details). Confirm a failed wakeup shows that page on the stacks. -->

If visitors get a page headed **This app is not running** instead (the browser tab says Application Disabled), a deploy or start of a stopped or sleeping app has failed. Keboola stops trying, and visits no longer wake the app. One failed start is enough, even though the app's page warns that it "was disabled because it failed to start automatically multiple times." A failed **Redeploy** of a running app doesn't do this: the previous version keeps running and still wakes on visits.

To bring it back, fix whatever makes it fail, then start it by hand. For an app Kai built, Kai can do both: the Builder shows a warning too, with a **Fix with Kai** button. The button asks Kai to read the app's logs and recent runs, tell you what it found before changing anything, then deploy the fix and start the app.

Otherwise, find the cause yourself. On the app's **All Runs** tab, open a failed run to see the reason and the startup log. From a terminal, `kbagent data-app runs --project <alias> --app-id <app id>` lists recent runs with each failure's reason; put `--json` before `data-app` to get their startup logs as well. [The app doesn't start](#the-app-doesnt-start) lists the usual causes. Once it's fixed, start the app with **Start** on its page, or `kbagent data-app deploy --project <alias> --app-id <app id> --wait` from a terminal.

---

**Next:** [Apps reference →](/data-apps/reference/)
