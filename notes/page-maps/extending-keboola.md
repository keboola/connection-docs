# Extending Keboola: page map

Draft for owner approval, 2026-11-27. Stage: structure only. This section is a 1:1 port from developers.keboola.com, so the map follows `devdocs-rework` on top of `section-rework`: fold uniform families, pull cookbooks out of reference pages, and offer two variants. Placement was checked with `migration-placement`; the cross-section questions are at the end.

Evidence: the `docs-diataxis-check` script (47 pages, 32 FAIL, 65 WARN, 8 EVIDENCE), two `diataxis-checker` runs (six pages read as mixed: configuration-schema, logging, code-patterns/interface, deployment, processors, and the tutorial pages carrying alternative paths), the known-rot sweep below, and a search of the rest of help for the same concepts.


**Refreshed 2026-12-09 against main `a049cb8d1`.** The script now reads 47 pages, 31 FAIL, 64 WARN, 9 EVIDENCE; no page was added or removed. What changed since 2026-11-27:

- The tutorial pages (`component/tutorial`, its `debugging` child, `code-patterns/tutorial`, `artifacts/tutorial`) and `publish` moved to MDX and got Before you start boxes and **Check:** steps. On the component tutorial, its `debugging` child and the artifacts tutorial the check is a set of tabs with a Kai prompt and a kbagent command. The component tutorial grew from 255 to 314 lines; Q5 (rewrite or retire it) still stands, and a rewrite now has to keep those tabs working.
- **Open PRs on these pages:** #1094 flips developers.keboola.com links across `extend/` and the pages that link into it. It should land before either variant starts moving pages.

## Known rot (decides whether some pages survive)

| Pattern | Pages | Why it matters |
|---|---|---|
| `ex-docs-tutorial` (example repo returns 404) | component/tutorial, tutorial/input-mapping, tutorial/debugging, running, deployment | The whole tutorial walks through that repo |
| `travis` (no Travis template ships) | component/tutorial, tutorial/input-mapping, tutorial/output-mapping, tutorial/configuration, processors | Screenshots and steps assume Travis |
| `quay.io` (images last tagged 2021) | component/tutorial, running, deployment | Commands pull from it |
| `component-generator` (frozen since 2023) | component/, tutorial, deployment, implementation, php, python | The live Python entry point is `cookiecutter-python-component` |
| `sandbox` (now Workspaces) | common-interface/oauth, running | Wording |

This is accuracy work, not structure, but it changes the map: if the tutorial can't be made to run, it gets rewritten on a live repo or retired (Q5). The structure below assumes it is rewritten in place.

## Current pages

| Group | Pages (lines) | Reads as | Problem |
|---|---|---|---|
| Overview | `extend/` (67) | explanation | Splits by audience (customer / external company / data scientist); doesn't map jobs, encryption, publish, development project |
| Component hub | `component/` (109) | explanation | Its "Next steps" maps only the tutorial and publish |
| Tutorial | `component/tutorial/` (256), `input-mapping/` (87), `output-mapping/` (103), `configuration/` (156), `processors/` (114), `debugging/` (222) | tutorial | Alternative paths (Python vs PHP/R, Travis vs GitHub); `debugging` is really a how-to and repeats `running/` |
| Run and ship | `running/` (280), `deployment/` (312), `publish/` (133), `publish/checklist/` (47), `development-project/` (27) | how-to / mixed | Deployment mixes how it works + per-CI setup + inputs table; Publish is 80 lines of review rules under a how-to marker |
| Build details | `processors/` (308), `implementation/` (141) + `php/` (277), `python/` (421), `r/` (128), `code-patterns/` (22) + `interface/` (186) + `tutorial/` (160) | mixed | Two pages titled "Processors"; code-patterns hub is 72 words; implementation hub doesn't map its children |
| UI | `ui-options/` (121), `configuration-schema/` (281), `…/examples/` (678), `…/sync-action-examples/` (263), `default-configuration/` (107) | reference, one mixed | Configuration schema mixes formats/options reference with live-editor steps |
| Common interface | `common-interface/` (46), `folders/` (305), `config-file/` (810), `environment/` (68), `logging/` (153), `oauth/` (96), `actions/` (107), `development-branches/` (58), `artifacts/` (138) + `tutorial/` (227) | reference, hub thin | Config file is ~620 lines of examples; logging mixes concept + per-language setup |
| Manifests | `manifest-files/` (28) + 6 leaves (27-109) + `out-tables-manifests-native-types/` (1087) | reference | A uniform family of thin pages; hub links none of them; native types has its own base-types section and ~940 lines of conversion tables |
| Jobs and security | `job-queue/` (97), `jobs/` (309), `encryption/` (163) | explanation, how-to + reference, reference | Jobs carries a 130-line job-object reference inside the how-to |

## Variant A (recommended): keep the tree, fold families, pull out cookbooks

Slugs mostly stay, which matters here: an earlier scan found 210 files in the `keboola` org linking `/extend/component` and 65 linking `/extend/common-interface`.

| # | Type | Title (reader's words) | Slug | Content | `redirect_from` |
|---|---|---|---|---|---|
| 1 | explanation | Build on Keboola: components and the developer platform | `extend` | Current text minus the per-audience advantages list (kept as one "why build" paragraph); maps every child; Generic Extractor becomes one paragraph linking `/components/extractors/generic-extractor/` | none |
| 2 | explanation | What a component is and how it runs | `extend/component` | Current hub, a full child map | none |
| 3 | tutorial | Build your first component | `extend/component/tutorial` | Current page, one path (Python, GitHub Actions); PHP/R/Bitbucket pointers move to #9 | none |
| 4 | tutorial | Read input tables in your component | `extend/component/tutorial/input-mapping` | Current page | none |
| 5 | tutorial | Write output tables from your component | `extend/component/tutorial/output-mapping` | Current page | none |
| 6 | tutorial | Pass configuration parameters to your component | `extend/component/tutorial/configuration` | Current page | none |
| 7 | tutorial | Add a processor to your component | `extend/component/tutorial/processors` | Current page; the "processor or component?" advice moves to #12 | none |
| 8 | how-to | Run and debug a component locally | `extend/component/running` | `running/` + `tutorial/debugging/` merged (one copy of the debug-job and data-folder steps) | `/extend/component/tutorial/debugging/` |
| 9 | how-to | Deploy a component with GitHub Actions, Bitbucket or GitLab | `extend/component/deployment` | Per-CI setup as `<Tabs syncKey="ci">`, manual deployment, testing live configurations; the inputs table stays as a step | none |
| 10 | how-to | Publish a component | `extend/publish` | Request approval in the Developer Portal; links #11 | none |
| 11 | reference | Component review rules and checklist | `extend/publish/checklist` | The review rules from `publish/` (name, description, icon, configuration, internals) + the checklist | none (anchors `publish/#component-name-and-description` etc. repointed) |
| 12 | reference | Processors: run steps before or after a component | `extend/component/processors` | Configuration, versions, parameters, rows, chaining; the "advanced feature" framing becomes the lede | none |
| 13 | explanation | Component implementation best practices | `extend/component/implementation` | Memory, error handling, processor design; maps PHP, Python, R | none |
| 14-16 | reference | Python / PHP / R component library | `extend/component/implementation/{python,php,r}` | Current pages with ledes | none |
| 17 | explanation | How code patterns work | `extend/component/code-patterns` | The 22-line hub + "Code Generation Process" from `interface/` | none |
| 18 | reference | Code pattern interface | `extend/component/code-patterns/interface` | Generate action, configuration, output format, schema | none |
| 19 | how-to | Build a code pattern component | `extend/component/code-patterns/tutorial` | Current page + the Developer Portal steps from `interface/` | none |
| 20 | reference | Component UI options | `extend/component/ui-options` | Current page; links default configuration | none |
| 21 | reference | Configuration schema reference | `extend/component/ui-options/configuration-schema` | Formats, options, legacy and deprecated features (the 85-line `links` block shrinks to a pointer) | none |
| 22 | how-to | Build and preview a configuration schema | `extend/component/ui-options/configuration-schema/develop` (new) | Live schema editor, generating with AI Kit, the worked example | none (new; anchor `#developing-and-previewing-schemas` repointed) |
| 23 | reference | Configuration schema examples: UI elements | `…/configuration-schema/examples` | Current page | none |
| 24 | reference | Configuration schema examples: sync action elements | `…/configuration-schema/sync-action-examples` | Current page | none |
| 25 | reference | Default configuration | `extend/component/ui-options/default-configuration` | Current page | none |
| 26 | explanation | The component interface: how Keboola and a component exchange data | `extend/common-interface` | Says what the interface is, then maps the channels; limits at the end | none |
| 27 | reference | Data folders (`/data/in`, `/data/out`) | `extend/common-interface/folders` | Current page; limits gathered at the end | none |
| 28 | reference | Configuration file (`config.json`) and state file | `extend/common-interface/config-file` | Root nodes, image parameters, state file | none |
| 29 | how-to | Configuration file examples: input and output mapping | `extend/common-interface/config-file/examples` (new) | The ~620 lines of table and file mapping examples, verbatim | none (new; anchors `config-file/#tables`, `#files`, `#examples` repointed) |
| 30 | reference | Environment variables and exit codes | `extend/common-interface/environment` | Current page, retitled | none |
| 31 | reference | Component logging: standard output and GELF | `extend/common-interface/logging` | Current page; per-language GELF setup in `<Tabs>` | none |
| 32 | reference | OAuth credentials in components | `extend/common-interface/oauth` | Current page | none |
| 33 | reference | Sync actions | `extend/common-interface/actions` | Current page, retitled | none |
| 34 | explanation | How a component runs in a development branch | `extend/common-interface/development-branches` | Current page, retitled; links the user page `/components/branches/` | none |
| 35 | reference | Artifacts | `extend/common-interface/artifacts` | Current page | none |
| 36 | how-to | Produce and consume artifacts | `extend/common-interface/artifacts/tutorial` | Current page, retyped how-to (four independent recipes) | none |
| 37 | reference | Manifest files | `extend/common-interface/manifest-files` | Format + a table of every manifest with links | none |
| 38 | reference | Input manifests: tables, files, S3 and ABS staging | `extend/common-interface/manifest-files/input` (new) | `in-tables`, `in-files`, `in-files-s3-staging`, `in-files-abs-staging` folded, one `##` each | `…/manifest-files/in-tables-manifests/`, `…/in-files-manifests/`, `…/in-files-s3-staging/`, `…/in-files-abs-staging/` |
| 39 | reference | Output manifests: tables and files | `extend/common-interface/manifest-files/output` (new) | `out-tables`, `out-files`, and the `schema` field section of native types | `…/manifest-files/out-tables-manifests/`, `…/out-files-manifests/` |
| 40 | reference | Native data type conversions by backend | `extend/common-interface/manifest-files/out-tables-manifests-native-types` | The conversion tables only; base types link to `/storage/tables/data-types/reference/`; the UI screenshots go to the Storage data-types page (Q4) | none |
| 41 | explanation | How the job queue runs components | `extend/job-queue` | Current page | none |
| 42 | how-to | Run a component or flow through the API | `extend/jobs` | Run, poll, debug job | none |
| 43 | reference | Job object: status, mode, type and runtime | `extend/jobs/properties` (new) | "Job properties" block | none (new; anchors `jobs/#job-status` etc. repointed) |
| 44 | reference | Encrypt values in a configuration | `extend/encryption` | Current page | none (placement Q2) |
| 45 | how-to | Get a development project | `extend/development-project` | Current page | none |

Removed slugs (all redirected): `tutorial/debugging/` → #8; the six manifest leaves → #38 and #39. New pages: 22, 29, 38, 39, 43. Net: 47 pages → 45.

## Variant B: rebuild flat

Same content, 1-2 nav levels, reader-need names (the shape `data-apps/` and `cli/` shipped):

```
extend/                         overview
extend/tutorial/…               the six-part tutorial (from component/tutorial/*)
extend/run-and-debug/           how-to
extend/deploy/                  how-to
extend/publish/ + /review/      how-to + reference
extend/ui/ + /ui/examples/      reference (ui-options, schema, default config; both example pages folded)
extend/spec/…                   reference: folders, config-file (+ examples), environment, logging,
                                oauth, sync-actions, branches, artifacts, manifests (input, output, types)
extend/libraries/{python,php,r} reference
extend/processors/, extend/code-patterns/, extend/jobs/, extend/job-queue/, extend/encryption/
```

It reads better, but almost every slug moves: about 40 `redirect_from` entries, two of them on the most-linked trees in the org. I'd only do it if you want the section to look like Apps and CLI and accept the redirect load. Variant A can be reshaped into B later; B can't be cheaply undone.

## Nav, after (Variant A)

```
Develop and integrate
  Extending Keboola                (1)
    Components                     (2)  ← nav title becomes "Build a component" (Q1)
      Tutorial                     (3)
        Input mapping              (4)
        Output mapping             (5)
        Configuration              (6)
        Processors                 (7)
      Run and debug locally        (8)
      Deploy                       (9)
      Processors                   (12)
      Implementation               (13)
        Python / PHP / R           (14-16)
      Code patterns                (17)
        Interface                  (18)
        Build one                  (19)
      UI options                   (20)
        Configuration schema       (21)
          Build and preview        (22)
          UI element examples      (23)
          Sync action examples     (24)
        Default configuration      (25)
    Component interface            (26)
      Data folders                 (27)
      Configuration file           (28)
        Examples                   (29)
      Environment                  (30)
      Logging                      (31)
      OAuth                        (32)
      Sync actions                 (33)
      Development branches         (34)
      Artifacts                    (35)
        Recipes                    (36)
      Manifest files               (37)
        Input                      (38)
        Output                     (39)
        Native types               (40)
    Job queue                      (41)
    Run jobs via API               (42)
      Job object                   (43)
    Encryption                     (44)
    Publish                        (10)
      Review rules and checklist   (11)
    Development project            (45)
```

## Reading order (`Next` chain)

1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 12 → 13 → 14 → 15 → 16 → 17 → 18 → 19 → 20 → 21 → 22 → 23 → 24 → 25 → 26 → 27 → 28 → 29 → 30 → 31 → 32 → 33 → 34 → 35 → 36 → 37 → 38 → 39 → 40 → 41 → 42 → 43 → 44 → 10 → 11 → 45

## Open questions for the owner

- **Q0. Variant A or B?** A keeps slugs and folds the thin families; B flattens everything and needs ~40 redirects. I recommend A.
- **Q1. Two nav entries called "Components".** `/components/` is the "use components" catalog and `/extend/component/` is "build a component". Options: (a) retitle the Extend one "Build a component" and keep both trees; (b) merge Extend under a single developer group with a different top-level name; (c) leave it. I'd pick (a). This is a standing regroup question, so it's your call.
- **Q2. Where do Encryption and Processors live?** Both are used by people who never build a component: `#` secret values are in every connector configuration and in the CLI; processors can be added to any configuration. Options for each: (a) stay under Extend and get linked from `/components/configurations/`; (b) move to Components (use side) with a redirect, leaving the build-side detail here. Inbound links come from Components, CLI and Storage pages, so they are cross-cutting. I lean (a) for Encryption (it's an API) and (b) for Processors (users configure them), but it's yours.
- **Q3. Jobs pages across Extend and Management.** Same question as Management Q3: `extend/job-queue`, `extend/jobs` and `management/jobs`. Keep apart and cross-link, or group.
- **Q4. Native types: who owns the type-conversion tables?** The 940 lines of conversion tables describe how Storage types map per backend, which users hit when they create typed tables. Options: (a) stay here as a component-author reference, with base types linking to Storage; (b) move to `storage/tables/data-types/` as a second reference page, with this page keeping only the manifest `schema` field. I'd pick (b); the Storage data-types page already holds the base types.
- **Q5. Does the tutorial survive?** It depends on a deleted repo, Travis and quay.io images. Options: (a) rewrite it on `cookiecutter-python-component` and GitHub Actions (keeps the six pages); (b) retire it and point at the code-pattern and AI Kit "Component Developer" routes. The owner of the component tooling has to decide this.
- **Q6. Development branches page.** The checker flagged an audience split with `/components/branches/`. The pages answer different questions (how a component behaves in a branch vs how to use branches), so I'd keep both and retitle this one (#34). Confirm.

## Placement check (`migration-placement`)

- Generic Extractor: already moved to `components/extractors/generic-extractor/`; no stub left under `other/`. Extend keeps one linking paragraph. No change needed.
- Code patterns: user page `/transformations/code-patterns/` and builder pages here answer different needs; cross-link both ways. No regroup.
- Development branches: see Q6.
- Jobs, Encryption, Processors, Native types: cross-cutting, listed above as Q2-Q4. No nav change until decided.
- API pages: `extend/jobs` is one of the scattered API pages; the API regroup question is in the Overview and Flows map.
