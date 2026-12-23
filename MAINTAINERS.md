# Maintainer handoff

Use this guide to take over the project without prior chat history. The [repository](https://github.com/cjgunase/spatial-biology-ai) is the source of truth. The [published atlas](https://cjgunase.github.io/spatial-biology-ai/) follows the root of `main`.

## First day

- Read the [contribution guide](CONTRIBUTING.md), [architecture](ARCHITECTURE.md) and [research standards](RESEARCH_METHODOLOGY.md). Review the [roadmap](ROADMAP.md) and open issues.
- Clone the repository, run `node check.cjs` and follow the local preview instructions. Make a small change on a branch. Review the diff and test the affected route.
- Use a personal GitHub account. External contributors can fork and open pull requests. Only the owner should decide who needs additional access. Never share passwords or access tokens.

## Review a contribution

1. Read the diff before running code. Treat JavaScript data files and notebooks as executable. Check for credentials, private content, dependency changes and new external services.
2. For scientific content, verify at least the source identity, claim, evidence location and limitations. Seek specialist review for disputed interpretations. Note what remains uncertain.
3. Run the checks in [CONTRIBUTING.md](CONTRIBUTING.md). For projects that touch multiple views, use the smoke test below. Record the results in the pull request.
4. Confirm that identifiers, bookmarks and existing learner progress still work. If a migration is needed, test against a disposable copy of representative state.
5. Review remaining risks and merge when ready. Do not assume that GitHub enforces human review or automatically runs the local checker.

## Smoke test

| Action | Expected result |
| --- | --- |
| Open `#map/1`, check a task and reload | Task remains checked in the same browser with storage enabled |
| Open `#papers/16` and `#history/16` | Both select the same paper in different list orders |
| Open `#lab/1/5`, set gap to 201 and grouping to 100, then run | The label changes to distant |
| Open `#engine/3` and change the radius | The edge count updates |
| Filter `#resources/Data` | Only dataset entries appear |
| Search for TLS survival at `#agent` | Local candidates include links to their PubMed records |
| Export a test journal at `#journal` | Markdown contains the test notes and progress |

## Publish and recover

Every push to `main` can update the live site. GitHub Pages serves static files with `.nojekyll`. No package build or deployment token is required for the current setup.

1. Review the [Pages deployment](https://github.com/cjgunase/spatial-biology-ai/actions) for the intended commit. Wait for deployment success.
2. Open the live page in a fresh browser session. Check the changed view and any linked resources. Confirm a direct hash URL works on reload.
3. If a page breaks, check the browser console and deployment logs. For a bad ordinary commit, branch from current `main`, use `git revert COMMIT_SHA` with its actual SHA and submit the revert for review. For a merge commit, inspect its parents before choosing a mainline. Verify the replacement deployment. Avoid rewriting shared history.
4. For exposed credentials or personal data, follow [SECURITY.md](SECURITY.md). A revert leaves earlier copies in history.

## Maintenance decisions

Keep planned work in [ROADMAP.md](ROADMAP.md). Record shipped changes in [CHANGELOG.md](CHANGELOG.md) with a date and links when available. Avoid assigning a release number until a release is actually made. Before transferring the project or changing its URL, update GitHub links, Colab links, issue templates and Pages paths. Remind learners to export journals before an origin change.
