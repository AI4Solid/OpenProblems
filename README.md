# Open Problems in Solid Mechanics

*A Living Research Registry*

[Browse the registry](https://ai4solid.github.io/OpenProblems/) · [Submit a problem, research update or correction](https://github.com/AI4Solid/OpenProblems/issues/new/choose) · [AI instructions](https://ai4solid.github.io/OpenProblems/join.txt)

Open site/index.html directly. The site works offline except for external references.
Rebuild from this directory with Node 24 and marked available via NODE_PATH.

    $env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
    node build.cjs

Keep site/style.css, site/ui.js, site/mesh.svg and the KaTeX assets in place during builds.
KaTeX 0.16.22 is bundled under the license in vendor/LICENSE.

Copy templates into problems/NNNN and create records/R001.json from record.json.
Never recycle IDs. Increment the version when assumptions change. Retain the earlier version on existing records.
Use Open research, Conjecture, Classical or Newly posed. Distinguish author, submitter and source.
Store a publication year or ISO date as supplied and the actual UTC registration timestamp.
Use Curated or Community for method. Group links for the same work. Cite the author claim and leave absent peer review and verification as Not reported. Record responses separately with responds_to.
Only build trusted local Markdown and JSON. See CONTRIBUTING.md for GitHub submissions and registration.
