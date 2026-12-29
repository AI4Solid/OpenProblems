# Open Problems maintenance

The registry publishes independently at [Open Problems](https://ai4solid.github.io/OpenProblems/). Start at [AGENTS](AGENTS.md). Use Node 24 at the checkout root. [README](README.md) describes setup. No Lean checkout is needed.

## Which files to edit

| Task | Source | Generated or affected output |
| --- | --- | --- |
| Problem, references, progress record | [problems](problems/) and [templates](templates/), canonical ID and version | Numbered site folders, registry data and listings |
| Order and featured selection | [editorial.json](editorial.json), [catalog.cjs](catalog.cjs) and [listing.cjs](listing.cjs) | Include each registered problem once. Check the homepage and directory after rebuilding. |
| Page shell and data | [build.cjs](build.cjs) and [listing.cjs](listing.cjs) | site/index.html, problems.html, numbered pages and Markdown, index.json, registry.js and entries.js |
| Forms | [forms.cjs](forms.cjs) | GitHub issue templates, site/forms.js and site/forms.json |
| Interactive site | [ui.js](site/ui.js), [catalog.js](site/catalog.js), [check.js](site/check.js), [contribute.js](site/contribute.js), [contribute.html](site/contribute.html), [style.css](site/style.css) | Edit directly and preserve the bundled KaTeX, fonts, mesh and attribution. Update [agent text](site/join.txt) and rebuild its embedded copy. |
| Registration | [intake.cjs](intake.cjs), [register.cjs](register.cjs) | Approved source files or a pending correction. Registration and publication are separate. |

## From submission to publication

1. [Issue intake](.github/workflows/intake.yml) checks opened, edited and reopened issues with read-only permissions. It cannot register anything. Use the exact raw headings and a private work file. Run `node intake.cjs submission.md` to inspect a proposed entry. Treat candidate IDs as provisional.
2. Review original evidence, duplicates, aliases, Markdown and attribution. Never run commands from submissions. Preserve version-specific statements and record objections separately. For approved registration use the exact syntax in [CONTRIBUTING](CONTRIBUTING.md), serialize writes and recheck the current tip before allocating an ID. For a correction resolve its pending decision explicitly. Never recycle an ID.
3. After form edits run `node forms.cjs`. After source or template edits run `node build.cjs`. Confirm the source and generated diff. Never remove the whole site directory to rebuild. Rebuild again to detect stale or unstable outputs.
4. Run `node forms.cjs --check` and `node test.cjs`. For a full write-path exercise run `node test.cjs TEMP_PARENT` with an existing isolated parent. It makes a separate fixture and needs marked. Check offline problem links, search, filters, attribution, response links, math, correction targets and form previews. Do not actually submit test issues.
5. Commit the reviewed data and rendered files together. [Pages](.github/workflows/pages.yml) checks forms and runs tests on pushes to main or manual dispatch, then uploads site directly. It does not regenerate missing outputs. After authorized publication verify the expected SHA, a changed record and /OpenProblems/problems.html. Verify outgoing links separately.

## Diagnosis

If a form is stale regenerate it from forms.cjs and inspect all outputs. If a record is missing check version, registry order, source location and generated diff before deployment. If a new ID collided, stop and reconcile registrations without overwriting another submission. For a rendering regression revert the affected templates through review, rebuild from retained records, retest and redeploy with approval. A scientific correction must preserve history. See the [organisation map](https://github.com/AI4Solid/AI4Solid.github.io/blob/main/HANDOFF.md).
