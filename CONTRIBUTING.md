# Contributing to Spatial Biology AI

A useful first contribution might be a clearer explanation of a figure, a corrected PubMed ID or a small reproducible exercise. You can contribute without installing software or having write access.

## Suggest a change on GitHub

1. Search [existing issues](https://github.com/cjgunase/spatial-biology-ai/issues). Open an [issue](https://github.com/cjgunase/spatial-biology-ai/issues/new/choose) for a correction, resource or bug.
2. Include the atlas link and what a learner should see. For a scientific claim, include a DOI or PMID, the figure or section, and what it supports.
3. Keep examples public and anonymous. Never attach credentials, patient data, private journals or restricted articles. For sensitive reports see [Security](SECURITY.md).

Read our [code of conduct](CODE_OF_CONDUCT.md). Discuss large features first so others can flag overlap. Please explain disagreements with evidence, avoid personal remarks and welcome questions from beginners.

## Submit an edit

For a small change, use GitHub’s pencil icon, propose the edit on a branch or fork, then open a pull request to `main`. For local development, fork the repository if you do not have write access. Replace YOUR-ACCOUNT with the owner of the repository you can push to.

```sh
git clone https://github.com/YOUR-ACCOUNT/spatial-biology-ai.git
cd spatial-biology-ai
git switch -c docs/clarify-tissue-map
node check.cjs
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [the local atlas](http://127.0.0.1:8000/). Stop the server with Ctrl+C. Use Node 18 or newer for the checker. The site itself requires only a browser. No package installation or account keys are needed for the web app.

### Papers and resources

Use [Resources → Prepare an entry](https://cjgunase.github.io/spatial-biology-ai/#resources). Copy the generated entry before the final closing bracket in the indicated file. The form prepares a draft locally. Review it before submitting.

| Change | File and rules |
| --- | --- |
| PubMed paper | [data/papers.js](data/papers.js) uses a JSON array inside a JavaScript assignment. Use double quotes and no comments or trailing commas inside the array. Pick the next unused positive integer for `order`. Keep existing numbers and PMIDs stable. |
| Code, data, course, history or API link | [data/resources.js](data/resources.js) stores rows of type, title, learning goal and HTTPS URL. Check access conditions and describe what the learner can do. |
| Learning task | [data/path.js](data/path.js) stores a stable task ID, title, exercise and one or more link pairs. Test the linked view and preserve existing task IDs. |
| Notebook | [code/](code/) contains runnable examples. State dependencies, random seeds, input provenance and expected output. Restart the kernel and run all cells before submitting. Inspect outputs for private information. |

The reading tracks are **Immune**, **Maps** and **Code**. Assign a difficulty based on the suggested exercise. Level 1 asks a beginner to interpret one picture. Level 2 identifies what a method measures. Level 3 follows a workflow. Level 4 compares study designs or outcomes. Level 5 critiques assumptions or validation. A paper can be technically demanding and still have an accessible introductory activity.

For articles without a PMID, use a history or course resource with a stable source link. Do not invent an identifier. See [Research methodology](RESEARCH_METHODOLOGY.md) for how to handle corrections and uncertain evidence.

## Check your change

- Run `node check.cjs` from the repository root. It checks JavaScript syntax, selected content rules and references. It does not verify live URLs, scientific accuracy or visual layout.
- For content, open the actual destination. Test the entry in search and its linked learning task. Compare both reading orders for new papers.
- For interface changes, test keyboard navigation and a narrow phone viewport. Save a throwaway note, reload and check the export. Keep real journal entries out of screenshots.
- For changes to paper parsing, run `python3 code/spatial_scout.py "TLS survival"`. The scout requires Python 3.9+ and internet access. If Europe PMC is unavailable, document the limitation.
- For documentation, follow the changed instructions and verify relative links from the file containing them.

## Open the pull request

Stage only the intended files. For example, after editing the contribution guide, run the following.

```sh
git add CONTRIBUTING.md
git diff --cached --check
git diff --cached
git commit -m "Clarify how to submit a tissue mapping exercise"
git push -u origin HEAD
```

In the pull request, describe the learner benefit, sources, checks performed and remaining limitations. Disclose substantive AI assistance and verify its claims yourself. Credit sources and contribute only material you can share under the applicable terms.

Maintainers review the diff and evidence, request changes where necessary and decide whether to merge. A merge to `main` publishes the site. See [Maintainer guide](MAINTAINERS.md) for the handoff.

## Contribution terms

By submitting your original work for inclusion, you agree to make its software portions available under [MIT](LICENSE) and its educational content and documentation under [CC BY 4.0](LICENSE-CC-BY-4.0.txt). Identify any third-party material separately, including its source and permissions. Read [Licensing](LICENSING.md) for examples of how these terms apply to notebooks and mixed files.
