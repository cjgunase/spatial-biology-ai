# Spatial Biology AI

[Open the learning atlas](https://cjgunase.github.io/spatial-biology-ai/) · [Reading history](https://cjgunase.github.io/spatial-biology-ai/#history) · [Visual labs](https://cjgunase.github.io/spatial-biology-ai/#lab/1/4) · [Open in Colab](https://colab.research.google.com/github/cjgunase/spatial-biology-ai/blob/main/code/tls.ipynb)

A beginner-friendly learning path for building a spatial biology research assistant. The running case study is [Cho et al., Science (2026)](https://doi.org/10.1126/science.adz2742). Visuals and numerical exercises use synthetic data unless labeled with published counts. This project is educational. It does not provide clinical recommendations or reproduce the study's trained models.

## Project handbook

| I want to… | Start here |
| --- | --- |
| Suggest a paper, fix a bug or submit code | [Contributing](CONTRIBUTING.md) · [Open an issue](https://github.com/cjgunase/spatial-biology-ai/issues/new/choose) |
| Review a claim or assess an AI answer | [Research methodology](RESEARCH_METHODOLOGY.md) |
| Understand the site, storage and Python tools | [Architecture](ARCHITECTURE.md) |
| Maintain, deploy or recover the site | [Maintainer handoff](MAINTAINERS.md) |
| Work with an AI coding assistant | [Agent instructions](AGENTS.md) |
| Find planned work or shipped changes | [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) |
| Understand community expectations | [Code of conduct](CODE_OF_CONDUCT.md) |
| Report a sensitive problem | [Security and privacy](SECURITY.md) |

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

Use the entry form in [Resources](https://cjgunase.github.io/spatial-biology-ai/#resources) to prepare a paper, dataset, course or code link. Follow the [contribution guide](CONTRIBUTING.md) to submit it. The form does not publish anything automatically.

Run `node check.cjs` from the repository root with Node 18+ to check the core data files and references. Review live links and scientific evidence separately.

## Credits

Bibliographic metadata was assembled using PubMed and Europe PMC. Historical orientation draws on [Moses and Pachter (2022)](https://pubmed.ncbi.nlm.nih.gov/35273392/). The atlas links to the original figures. The browser runtime includes [Skulpt and its license](vendor/LICENSE).

## Licensing

- Original software and code examples use the [MIT License](LICENSE).
- Original lessons, diagrams and documentation use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

See the [reuse and attribution guide](LICENSING.md) for mixed files, a sample credit and third-party exclusions. Published papers, datasets and vendor libraries retain their own terms.
