# Spatial Biology AI

[Open the learning atlas](https://cjgunase.github.io/spatial-biology-ai/) · [Reading history](https://cjgunase.github.io/spatial-biology-ai/#history) · [Visual labs](https://cjgunase.github.io/spatial-biology-ai/#lab/1/4) · [Open in Colab](https://colab.research.google.com/github/cjgunase/spatial-biology-ai/blob/main/code/tls.ipynb)

A beginner-friendly learning path for building a spatial biology research assistant. The running case study is [Cho et al., Science (2026)](https://doi.org/10.1126/science.adz2742). Visuals and numerical exercises use synthetic data unless labeled with published counts. This project is educational. It does not provide clinical recommendations or reproduce the study's trained models.

## Follow the path

| Stage | Practice | Milestone |
| --- | --- | --- |
| [1. Cells and cancer](https://cjgunase.github.io/spatial-biology-ai/#map/1) | Immune cells, tissue, Python basics | Compare scattered and organized cells |
| [2. Tissue mapping](https://cjgunase.github.io/spatial-biology-ai/#map/2) | Staining, RNA, data tables | Build a measurement timeline |
| [3. Machine learning](https://cjgunase.github.io/spatial-biology-ai/#map/3) | Scaling, K-means, baselines | Analyze clustering errors |
| [4. Deep learning](https://cjgunase.github.io/spatial-biology-ai/#map/4) | Convolution, segmentation, validation | Write a model card |
| [5. Spatial AI](https://cjgunase.github.io/spatial-biology-ai/#map/5) | Graphs, multimodal learning, PCA | Compare neighborhoods |
| [6. Research agent](https://cjgunase.github.io/spatial-biology-ai/#map/6) | Literature retrieval and review | Compare studies with citations |

The six project stages connect five TLS labs and five paper difficulty levels. Each track serves a different purpose. Tick tasks manually after completing the linked work. Journal notes, task completion and quiz answers live in browser storage. Use **Journal → Export journal** to save a Markdown copy. A different device, browser or site origin has separate storage.

## Run locally

Open index.html directly, or run the following from the repository root and visit [localhost](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The static site runs without a build step. The in-browser editor uses [Skulpt](https://skulpt.org/) for basic Python. For NumPy, Matplotlib and scikit-learn use the notebook. Only run code you trust.

## Literature scout

```sh
python3 code/spatial_scout.py "TLS survival"
python3 code/spatial_scout.py "spatial RNA imaging"
```

Python 3.9+ with internet access is sufficient. The scout ranks the local paper list by keywords and sends selected identifiers to [Europe PMC](https://europepmc.org/RestfulWebService) to retrieve matching abstract sentences. This prototype has no LLM or API key. Inspect the full paper and context before using any excerpt. The research desk outlines the later retrieval, synthesis and evaluation work.

## Add material

1. Open [Resources](https://cjgunase.github.io/spatial-biology-ai/#resources) and expand **Prepare a paper, dataset, code or tutorial entry**. Generate an entry and copy it. The form prepares text locally. It does not write to GitHub.
2. Use the edit link in the form. Paste before the final closing square bracket. Keep exactly one comma between entries. For a paper, retain valid JSON inside the array, with double quotes and no trailing comma after the last object. The scout reads this same array.
3. Check the preview locally, run `node check.cjs` with Node 18+ if available, and commit to main or propose a pull request. GitHub Pages publishes the root of main.

| File | What to change |
| --- | --- |
| [data/papers.js](data/papers.js) | Publication metadata, track, difficulty 1–5, reading activity and self-check. Preserve existing order IDs and PMIDs. |
| [data/resources.js](data/resources.js) | Resource rows with type, title, learning goal and HTTPS link. Include dataset license, accession, units and applicable restrictions in the description or linked record. |
| [data/path.js](data/path.js) | Projects, task links and explanations. Keep task IDs stable so existing checkmarks still work. |
| [code](code) | Small scripts and reproducible notebooks with dependencies, sources, seeds and expected output. |
| [js/atlas.js](js/atlas.js) | Navigation, journal, AI demos, library and research desk. |
| [js/lab.js](js/lab.js) | TLS case study, simulations, quizzes and browser Python. |

Use original summaries, verify identifiers and link to authorized copies. Third-party publications and datasets retain their own terms. Avoid committing credentials, identifiable records, private notes and restricted files. Check notebook outputs for sensitive content. For a fork, update the repository and Pages links in the resource list, README and interface.

## Credits

Bibliographic metadata was assembled using PubMed and Europe PMC. Historical orientation draws on [Moses and Pachter (2022)](https://pubmed.ncbi.nlm.nih.gov/35273392/). The atlas links to the original figures. The browser runtime includes [Skulpt and its license](vendor/LICENSE).
