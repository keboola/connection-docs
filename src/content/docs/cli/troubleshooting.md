---
title: Troubleshooting kbagent
lastUpdated: 2026-11-23
slug: 'cli/troubleshooting'
sidebar:
  label: Troubleshooting
description: 'The most common kbagent CLI failures and their fixes — install and PATH issues, token and permission errors, firewall denials, sync conflicts, and connectivity problems.'
---



The failures you're most likely to hit with [kbagent](/cli/), each with its cause and fix. With `--json`, failures carry a stable machine-readable `code` — it's shown here where one applies, and the [full catalogue](https://github.com/keboola/cli/blob/main/docs/error-codes.md) lives in the CLI repo.

`kbagent doctor` is the universal first step: it checks your config, connections, and version, and often names the problem outright. It reports what it finds; the fixes below are the manual follow-up.

<!-- Reference-type page. Error codes + semantics verified against keboola/cli docs/error-codes.md (CI-gated catalogue) and the section's earlier source-level review (v0.66.1–v0.76.1). -->

## `kbagent: command not found` after install

**Cause:** the install location isn't on your shell's `PATH` yet (the install script and `uv tool install` both place the binary in a per-user directory).

**Fix:** restart the terminal (or re-source your shell profile). If it persists after a `uv` install, run `uv tool update-shell` and open a new terminal. As a no-install fallback, `uvx` works immediately:

```bash
uvx --from keboola-cli kbagent --version
```

## Invalid or expired token — `INVALID_TOKEN`

**Cause:** the API token registered for the project was revoked, expired, or mistyped.

**Fix:** for a project you signed in with `auth login`, simply sign in again:

```bash
kbagent auth login --stack https://connection.keboola.com --register-projects
```

For a legacy static-token project, create a fresh token on the **Project settings → Developer settings → API tokens** page and give it to the project you already registered:

<!-- kbagent-check: skip-next. `--legacy-token` ships with the next kbagent release (keboola/cli PR1); the vendored command reference is v1.4.5. -->
```bash
kbagent project edit --project prod --legacy-token --token NEW_TOKEN
```

For projects onboarded via `org setup`, `kbagent project refresh` re-mints the project token instead.

## Token lacks permission — `ACCESS_DENIED` / `MISSING_MASTER_TOKEN`

**Cause:** the operation needs more than the token you have. To browse, give the API token access to the buckets and components you want to see. Creating branches needs a token that may manage development branches, creating workspaces needs write access to an output bucket. `kbagent token create` needs a project registered with your legacy storage token (`project add --legacy-token`), and a role that may create tokens. A project connected with `auth login` is usually refused.

<!-- Checked 2026-11-30: Storage API spec (POST dev-branches 403 without `canManageDevBranches`; POST workspaces 403 without write access to an output bucket); keboola/cli commands/token.py guards the isMasterToken check for `token create`. Same sources as cli/getting-started and cli/workflows. -->

**Fix:** re-register the project with a token that has the right for that operation ([API tokens](/management/project/tokens/)) — or keep the limited token on purpose and do the privileged step in the UI.

## Operation blocked by kbagent itself — `PERMISSION_DENIED`

**Cause:** not the API — kbagent's own [permission firewall](/cli/concepts/#the-permission-firewall). A session flag (`--deny-writes`, `--deny-destructive`) or a persisted policy is blocking the operation class.

**Fix:** see what's active, then loosen deliberately:

```bash
kbagent permissions show
kbagent permissions reset   # remove persisted restrictions
```

`permissions reset` asks a person to type a confirmation code in a real terminal; there is no `--yes`, so an agent can't run it. Session flags such as `--deny-writes` last for one command, so to lift them, run the command without them.

If you're inside a read-only local workspace (`init --from-global --read-only`), switch to a directory using your global config instead.

## `KBC_MANAGE_API_TOKEN` is ignored with a warning

**Cause:** by design. kbagent won't read the Manage API token from the environment unless you explicitly allow it — this closes the exfiltration risk of subprocesses inheriting the token.

**Fix:** pass the opt-in flag:

```bash
KBC_MANAGE_API_TOKEN=xxx kbagent --allow-env-manage-token \
  org setup --org-id 123 --url https://connection.keboola.com --yes
```

## `search` says Global Search isn't enabled

**Cause:** the project doesn't have Keboola's Global Search feature.

**Fix:** scan configurations directly instead:

```bash
kbagent search "shopify" --search-type config-based
```

## `NOT_INITIALIZED` — `.keboola/manifest.json` not found

**Cause:** you ran `sync status`, `sync diff` or `sync push` ([GitOps sync](/cli/concepts/#gitops-sync)) in a directory that was never initialized. `sync pull` initializes the directory itself.

**Fix:** initialize first, then pull:

```bash
kbagent sync init --project prod
kbagent sync pull
```

## `SYNC_CONFLICT` — local and remote both changed

**Cause:** since your last `sync pull`, the configuration changed both locally and in Keboola; kbagent refuses to overwrite silently. `sync pull` skips that configuration as locally modified, `sync push` refuses it ("Remote changes detected. Run 'sync pull' first."), and `sync pull --force` stops with `SYNC_CONFLICT`.

**Fix:** the `--json` error lists the conflicting configs under `details.conflicts`, and `kbagent sync diff` marks them `! CONFLICT`. To keep the Keboola version, run `kbagent sync pull --theirs`, which discards **all** local changes in the tree.

<!-- Checked 2026-11-23 with kbagent 1.4.1 on a throwaway config in project 264: plain pull skips, push refuses, pull --force gives SYNC_CONFLICT with details.conflicts[], pull --theirs resolves it. VERIFY(Nikita): how to keep local edits through a conflict was not run end to end (copy aside, pull --theirs, re-apply, push). -->

## Web UI or scheduled agents don't respond

**Cause:** both the browser dashboard and cron-scheduled agent tasks run through the local server, and it isn't running.

**Fix:** start the server with the web UI:

```bash
kbagent serve --ui
```

Plain `kbagent serve` runs the API and the agent scheduler without the browser UI. If it says the optional `server` extras are missing, reinstall with them: `uv tool install --force "keboola-cli[server]"`.

Keep it running (or supervise it) wherever scheduled agents are meant to fire — see [Web UI](/cli/web-ui/) and the [scheduled-agent recipe](/cli/workflows/#schedule-an-ai-agent).

## Timeouts, connection errors, or odd behavior after an update

**Cause:** `TIMEOUT` / `CONNECTION_ERROR` usually mean the stack URL is wrong for that project (each project lives on one [stack](/overview/#stacks)) or the network path is blocked. Odd behavior right after a release can be a stale install.

**Fix:** confirm connectivity and version:

```bash
kbagent project status
kbagent update
kbagent changelog
```

## Still stuck?

- `kbagent doctor` — health checks on your config and project connectivity.
- `kbagent context` — the full command reference for your installed version.
- The [error-code catalogue](https://github.com/keboola/cli/blob/main/docs/error-codes.md) — every `--json` `code` with its meaning.
- [Command reference](/cli/commands/) — flags and groups overview.
