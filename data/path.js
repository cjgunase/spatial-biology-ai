// Each task has a stable journal key, a title, an exercise, and links [label, destination].
const pathSteps = [
  {
    title: "Cells and cancer",
    skill: "Biology + Python basics",
    goal: "Why does location matter?",
    intro:
      "A tumor contains cancer cells, immune cells and supporting tissue. A B cell can develop into an antibody producer. Some T cells help B cells. Others kill abnormal cells. A local immune gathering called a tertiary lymphoid structure (TLS) can bring them together.",
    flow: ["Cells", "Tissue", "Immune cluster"],
    tasks: [
      [
        "cells",
        "Move 64 cells",
        "Drag grouping to zero and back. Count what stayed constant. Explain why a cluster can be visible even if the total number of cells never changes.",
        ["Move the cells", "#lab/1/4"],
      ],
      [
        "immune",
        "Sketch recognition",
        "Read the cancer-immunity cycle figure. Draw a tumor cell, a cell presenting a target and a T cell. Add arrows to show who recognizes what.",
        ["Paper 01", "#papers/1"],
        ["What is a TLS?", "#papers/2"],
      ],
      [
        "basics",
        "Write your first Python condition",
        "A variable stores a value. An if statement chooses a branch. Change gap from 200 to 201 and explain what the boundary means.",
        ["Run Python", "#lab/1/5"],
        ["Python guide", "#resources/Python"],
      ],
      [
        "counts",
        "Check the denominator",
        "Explain why 695 structures across 340 samples from 255 people cannot be treated as 695 independent patients.",
        ["Quiz", "#lab/1/2"],
        ["Teach it back", "#lab/1/3"],
      ],
    ],
    project:
      "Save a sketch showing scattered and clustered cells. Label one thing you can see and one thing you cannot infer.",
  },
  {
    title: "Tissue mapping",
    skill: "Microscopy + data tables",
    goal: "How does a cell get an address?",
    intro:
      "A gene is a stretch of DNA. Cells copy genes into RNA messages. Spatial transcriptomics measures those messages while recording their positions. One measurement spot can contain parts of several cells.",
    flow: ["Tissue slice", "RNA + coordinates", "Gene map"],
    tasks: [
      [
        "history",
        "Travel from staining to sequencing",
        "Switch to History. Trace fluorescent antibody labeling, in situ hybridization, single RNA imaging and the 2016 spatial capture grid. Draw what each method actually measures.",
        ["History", "#history/6"],
        ["Museum", "#papers/4"],
      ],
      [
        "markers",
        "Identify three patterns",
        "Compare early, primary and secondary follicle-like structures. Find the supporting mesh, then the germinal center where B cells can multiply and undergo selection.",
        ["Visual", "#lab/2/4"],
        ["Explain", "#lab/2/3"],
      ],
      [
        "matrix",
        "Build a table in NumPy and pandas",
        "Use rows for spots, columns for genes and a second table for x and y. Keep a shared spot ID. Shuffle one table, join by ID and check that coordinates are restored.",
        ["Practice notebook", "#resources/notebook"],
        ["AnnData", "#resources/AnnData"],
      ],
      [
        "rna",
        "Compare imaging and sequencing",
        "Follow one RNA through an imaging barcode and one capture spot through sequencing. Note how spatial resolution differs from gene coverage.",
        ["MERFISH", "#papers/15"],
        ["Spatial capture", "#papers/16"],
        ["Slide-seq", "#papers/17"],
      ],
    ],
    project:
      "Make a two-column timeline. For each technique, record what was directly measured and which spatial details were lost.",
  },
  {
    title: "Machine learning",
    skill: "Clustering + statistics",
    goal: "Can we discover structure in a table?",
    intro:
      "Machine learning (ML) finds patterns in examples. Supervised learning uses known answers. Unsupervised learning looks for structure without those labels. The study used two rounds of clustering to group structures by gene activity.",
    flow: ["Marker values", "Cluster centers", "E / P / S"],
    tasks: [
      [
        "math",
        "Learn distances and scaling",
        "Use a ruler on a scatterplot to find the nearest center. Learn vectors, mean, variance and z-scores. Ask what happens when one feature is measured on a much larger scale.",
        ["K-means demo", "#engine/1"],
      ],
      [
        "clusters",
        "Trace two decisions",
        "First look for a follicular network using CR2 and FCER2. Among mature examples, use MKI67 and BCL6 for germinal center evidence. Try contradictory markers.",
        ["Two-stage simulation", "#lab/2/1"],
        ["Test yourself", "#lab/2/2"],
      ],
      [
        "gradient",
        "Read a spatial gradient",
        "Follow the ring outward. Switch between tumor and normal tissue. Recreate the two slopes in Python, change noise and explain why distance is different from time.",
        ["Gradient", "#lab/3/4"],
        ["Python", "#lab/3/5"],
        ["Quiz", "#lab/3/2"],
      ],
      [
        "baseline",
        "Build a simple baseline",
        "Use scikit-learn to compare logistic regression and a decision tree on labeled public examples. Learn cross-validation, precision, recall and calibration. Separate patients before splitting images.",
        ["ML tools", "#resources/scikit"],
        ["Audit errors", "#lab/4/1"],
      ],
    ],
    project:
      "Submit a scatterplot, two cluster centers and a short error analysis. Explain why a numeric cluster label has no built-in biological meaning.",
  },
  {
    title: "Deep learning",
    skill: "Vision + evaluation",
    goal: "Can a model read a stained slide?",
    intro:
      "Deep learning (DL) is a branch of ML that learns features through layers of a neural network. A convolutional neural network scans small image patches. Detecting a candidate region, drawing its outline and assigning a class are distinct tasks.",
    flow: ["Slide image", "Find regions", "Predict maturity"],
    tasks: [
      [
        "kernel",
        "Move an image filter",
        "Use the 3 × 3 filter demo. Compare an edge with a flat patch. Learn tensors, convolutions, activations and pooling before studying a whole network.",
        ["Convolution", "#engine/2"],
      ],
      [
        "training",
        "Train a small image classifier",
        "Work through PyTorch basics on FashionMNIST. Trace loss, gradients, optimizer updates and validation. Keep a held-out set. Record three mistakes.",
        ["PyTorch", "#resources/PyTorch"],
      ],
      [
        "hooknet",
        "Follow the paper’s image pipeline",
        "HookNet-TLS located candidates. YOLOv8 classified the extracted regions. Compare masks from segmentation models such as U-Net with class labels. Locate the reference annotations.",
        ["HookNet-TLS", "#papers/23"],
        ["Pipeline", "#lab/4/0"],
      ],
      [
        "bias",
        "Stress-test accuracy",
        "Change the mature fraction while holding sensitivity and specificity fixed. Explain why false alarms can outnumber true positives. Keep localization errors separate.",
        ["100 regions", "#lab/4/4"],
        ["Quiz", "#lab/4/2"],
        ["Oral exam", "#lab/4/3"],
      ],
    ],
    project:
      "Write a model card that states the unit of prediction, target labels, split strategy, class balance, errors and where the model has not been tested.",
  },
  {
    title: "Spatial AI",
    skill: "Graphs + multimodal models",
    goal: "Which cells are neighbors?",
    intro:
      "A graph represents cells as nodes and relationships as edges. A graph neural network (GNN) can learn from a cell’s features and its neighbors. Multimodal models combine sources such as a tissue image and RNA counts.",
    flow: ["Coordinates", "Neighbor graph", "Combined features"],
    tasks: [
      [
        "graph",
        "Build a neighborhood graph",
        "Change the distance threshold. Compare a radius rule to k nearest neighbors. Check whether any links cross tissue gaps. A link alone cannot establish molecular communication.",
        ["Graph demo", "#engine/3"],
        ["Squidpy", "#papers/22"],
      ],
      [
        "data",
        "Explore a real public tissue section",
        "Choose a public Visium example. Inspect counts, coordinates, image scale and tissue mask. Use Scanpy and Squidpy to draw one gene map. Record sample IDs and usage terms.",
        ["Datasets", "#resources/Data"],
        ["Spatial tools", "#resources/Spatial"],
      ],
      [
        "fusion",
        "Distinguish observations and estimates",
        "Read iStar. Label measured spots, predicted fine-scale values and independent validation. Compare an image-only baseline with a combined model. Study embeddings, attention and contrastive learning.",
        ["iStar", "#papers/24"],
        ["Platform comparison", "#papers/26"],
        ["Graph learning", "#resources/Geometric"],
      ],
      [
        "pca",
        "Rebuild the paper’s score",
        "Change E, P and S counts, inspect the PCA axes, then include zeros in the cutoff. Compare survival associations with treatment-specific evidence. Review Figures 1–6.",
        ["Score lab", "#lab/5/1"],
        ["Cho et al.", "#papers/27"],
        ["Quiz", "#lab/5/2"],
        ["Explain", "#lab/5/3"],
      ],
    ],
    project:
      "Build a reproducible spatial map. Include a graph, a measured-versus-predicted legend and a sensitivity check across neighborhood sizes.",
  },
  {
    title: "AI research agent",
    skill: "Retrieval + evidence review",
    goal: "Can an answer be traced to evidence?",
    intro:
      "A literature assistant can retrieve papers, compare methods and identify unanswered questions. Start with a transparent keyword search. Add a language model only after you have a way to check its citations and uncertainty.",
    flow: ["Question", "Evidence retrieval", "Verified synthesis"],
    tasks: [
      [
        "query",
        "Start with a question",
        "Ask how different papers defined mature TLSs. Search the collection and compare study populations, assays, endpoints and inclusion rules.",
        ["Research desk", "#agent"],
        ["Maturity study", "#papers/20"],
      ],
      [
        "search",
        "Run the literature scout",
        "Download the project. Run the standard-library Python script in the repository root. Inspect the PubMed source for each excerpt. Record missing evidence explicitly.",
        ["Run instructions", "#agent"],
        ["Code", "#resources/scout"],
      ],
      [
        "rag",
        "Design retrieval-augmented generation (RAG)",
        "Break permitted full text into sections. Keep identifiers, titles and figure numbers with each passage. Compare keyword and embedding retrieval. Ask the model to cite every claim or abstain.",
        ["Architecture", "#agent"],
      ],
      [
        "audit",
        "Evaluate before adding autonomy",
        "Write 10 questions with verified passages and 5 with no supported answer. Measure recall in the top five, citation support and correct abstentions. Review disagreements manually.",
        ["Evaluation worksheet", "#agent"],
        ["Your journal", "#journal"],
      ],
    ],
    project:
      "Build a citation-backed comparison of two studies. For each conclusion, save a source, a relevant passage, a limitation and your review decision.",
  },
];
