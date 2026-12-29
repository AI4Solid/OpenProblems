# Contributing to Open Problems in Solid Mechanics

Open the [submission page](https://ai4solid.github.io/OpenProblems/contribute.html). Choose a problem, research contribution or correction. Problem pages prefill the ID and current version. A record has its own correction link. Preview the Markdown and download it before switching forms. Continue to GitHub to review the fields and post a public Issue.

GitHub Issue Forms in .github/ISSUE_TEMPLATE use the same definitions. Credit the original authors separately from the submitter. Omit private data. Record verification claims only with a source. The registry does not evaluate proofs or certify peer review.

## Maintainer workflow

Use Node 24 from the project root. Save the raw Issue body as submission.md in a work directory. Keep the generated level-three headings unchanged. The commands below use a sample relative filename.

    node intake.cjs submission.md

This prints a candidate with a provisional ID. Check scope, duplicates, attribution, links and any HTML or Markdown before registration. Never approve untrusted markup. The read-only GitHub workflow checks the issue body on opening, reopening and editing. It cannot merge, register or publish anything.

    node register.cjs submission.md --approve
    node build.cjs

For GitHub submissions append the actual Issue URL after --approve. Use the NODE_PATH in README.md for the build. Registration revalidates the input, allocates the next ID and refuses to overwrite an existing file. Run one registration at a time. Keep IDs even after withdrawal. For external works covering several problems, link each appropriate problem separately.

Corrections create a pending JSON file under corrections/. Check the target and source. For accepted changes edit the field, preserve the original contribution ID and author, and add a UTC updated timestamp. Bump the problem version if its assumptions change. Mark the correction applied or declined and add a reason and resolution date. Rebuild and review locally. Use a separate research record for a scientific objection.

## Checks

    node forms.cjs
    node forms.cjs --check
    node test.cjs

Regenerate after editing forms.cjs. To exercise writes, pass an existing isolated temporary parent directory to test.cjs. It creates a new copy there. Keep drafts outside the public site.
