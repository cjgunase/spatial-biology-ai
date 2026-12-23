# How the atlas works

The atlas is a static site with one HTML entry point. It has no application server, build pipeline, login, hosted language model or central progress database. GitHub Pages serves the root of the `main` branch. The separate Python tools run where a learner starts them.

```mermaid
flowchart LR
    P["data/papers.js"] --> A["js/atlas.js"]
    R["Resources and path data"] --> A
    A --> UI["index.html"]
    A --> L["js/lab.js"]
    L --> S["Skulpt in browser"]
    L --> UI
    UI <--> B["Browser storage"]
    P --> C["Python scout"]
    C --> E["Europe PMC"]
    N["TLS notebook"] --> J["Jupyter or Colab"]
```

## Follow a click

1. [index.html](index.html) loads the styles, vendored Skulpt runtime, data scripts, lab and atlas in that order. These classic scripts share a global scope. Check for name collisions when introducing new top-level bindings.
2. [js/atlas.js](js/atlas.js) calls `route()` on load and each hash change. The hash keeps deep links compatible with the GitHub Pages project path. Use relative asset URLs.
3. The router chooses the atlas outlet or the lab container. [js/lab.js](js/lab.js) provides shared DOM and drawing helpers as well as lessons, quiz data, exercises, interactive diagrams and Python examples.
4. [lab.css](lab.css) defines shared controls and lab presentation. [atlas.css](atlas.css) loads second and styles navigation, cards, responsive layouts and the learning map.

| Example hash | Meaning |
| --- | --- |
| `#map/3` | Third of six learning stages |
| `#papers/16`, `#history/16` | Same paper by stable order ID, sorted by difficulty or year |
| `#lab/2/4` | Second TLS level, visual view. Tab IDs are 0 read, 1 simulate, 2 practice, 3 explain, 4 visual and 5 Python |
| `#engine/1` to `#engine/3` | Clustering, image filter and neighborhood demos |
| `#resources/Data` | Dataset filter |
| `#agent`, `#journal`, `#review` | Research desk, personal notes and lab readiness |

## Data and persistence

- [Paper metadata](data/papers.js) serves both JavaScript and Python. The scout splits at the first equals sign, removes the final semicolon and parses strict JSON. Preserve that contract or change the scout and checker together.
- [Learning stages](data/path.js) link to [resources](data/resources.js), papers and demonstrations. Stage numbers are positional. Task checkmarks use the task ID. Reading notes and completed papers use the PMID.
- Browser storage keys are `sbai-atlas-v1` for the journal and `spatialBioLab1` for lab progress. Stage notes, quiz answers and oral notes use positional indexes. Reordering stages or questions can attach old answers to new prompts. Plan a migration before changing their meaning.
- Journal export is a human-readable Markdown download. There is no import or sync feature. A different browser origin has separate storage. Sites under the same origin can share browser storage. Do not enter sensitive data.

## Execution boundaries

| Component | Inputs and outputs |
| --- | --- |
| Browser research desk | Ranks up to five local matches using titles and prompts. No remote synthesis. |
| [Python scout](code/spatial_scout.py) | Ranks up to four candidates using its own keyword rules. Sends selected IDs to Europe PMC and displays a matching sentence when available. The rankers may disagree. |
| Browser Python | Runs basic examples through Skulpt. Changes to supported inputs redraw the diagram. The editor is for trusted code. |
| [Notebook](code/tls.ipynb) | Runs separately in Jupyter or Colab with NumPy, Matplotlib and scikit-learn. Saved plots illustrate synthetic examples and published aggregate counts. |

Treat data scripts as executable code during review. The checker evaluates them with Node’s VM. Review unfamiliar changes before running them. Avoid inserting untrusted text as HTML. Do not place secrets in client code, public files or notebook outputs.
