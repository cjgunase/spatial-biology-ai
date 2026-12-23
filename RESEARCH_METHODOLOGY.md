# Research and evidence standards

This is a curated teaching collection about spatial biology and AI. Its selection reflects a learning path. It cannot establish that a literature search was exhaustive or that a method was the first of its kind.

## Before adding a source

1. **Define the learning question.** What should a beginner be able to point to, calculate or explain?
2. **Select a source suited to the question.** Prefer original studies for findings, reviews for orientation and official documentation for software behavior. Identify preprints, reviews, datasets and product materials explicitly.
3. **Verify identity.** Match the title, authors, journal, year, DOI and PMID against the publisher or PubMed. Inspect linked corrections and retractions. Use the journal issue year for the timeline and explain important online-first differences.
4. **Record the evidence.** Save the section, figure, table or page and the version consulted. If only an abstract is available, label the limitation and avoid claims about unseen details.
5. **Check permissions.** Link to authorized copies. Record dataset accession, version, license and access conditions. Keep private records, restricted data, publisher PDFs and unlicensed figures out of the repository.
6. **Write an original activity.** Ask learners to compare two observations, identify a denominator or test a claim. Include a self-check and one limitation.

## Evidence record for a pull request

Copy and fill the relevant fields. Use “unknown” for missing information and “not applicable” where appropriate.

```text
Learning question
Source and version, DOI or PMID, date consulted
Evidence location and exact claim supported
Study design, population and unit of analysis
Measurement platform, spatial resolution and reference labels
Comparison, endpoint, estimate and reported uncertainty
Independent validation, cohort overlap and possible confounders
What is measured, inferred or simulated
Limitations and alternative explanations
License or access terms
Reviewer decision and reason
```

### Worked example

[Cho et al., Science (2026)](https://doi.org/10.1126/science.adz2742), [Figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13656019/#F1) and the spatial atlas results section report 695 tertiary lymphoid structures across 340 samples from 255 patients. The count of structures describes the dataset. To estimate patient prevalence we would need the number of distinct patients with at least one detected structure. These totals alone cannot answer that question.

## Review analysis claims

- **Statistics.** Keep patients, samples, slides, spots and cells distinct. Record the denominator, follow-up period and uncertainty where relevant. Consider repeated measurements within a patient.
- **Spatial AI.** State the target and source of labels. Distinguish finding regions from classifying them. Describe how patients and sites were separated across training and evaluation. Mark inferred fine-scale values clearly.
- **Clinical interpretation.** Separate prognosis from evidence that treatment benefit varies by marker group. Avoid individual recommendations. An observational association cannot establish causal direction.
- **Reproducibility.** Record input provenance, environment, transformations, seeds and expected outputs. For a teaching simulation, explain what is simplified and which parameters are invented.

## Evaluate a research assistant

Keep a dated test set with answerable questions, questions lacking evidence and verified source passages. Freeze the corpus and retrieval settings for each comparison. Use the same queries for each method.

| Measure | Definition |
| --- | --- |
| Complete retrieval at five | Fraction of answerable questions for which every required source appears among the first five results |
| Citation support | Fraction of checked factual claims supported by the cited passage in context |
| Correct abstention | Fraction of unsupported questions where the system explicitly declines to conclude |

The research desk records manual counts. The CLI scout returns up to four candidates, so report its cutoff separately. A human reviewer should check extracted passages, missing context and disagreements. Save failed examples alongside successes. Treat generated summaries as drafts.

## Corrections

[Report a correction](https://github.com/cjgunase/spatial-biology-ai/issues/new/choose) with the affected URL, current wording and authoritative evidence. Check dependent quizzes, figures, Python examples and reading prompts. For a retraction, flag the record and remove unsupported teaching claims. Preserve identifiers and record consequential corrections in the [changelog](CHANGELOG.md).
