const $ = (id) => document.getElementById(id);
const lessons = [
  [
    "Anatomy",
    "What makes an immune cluster a TLS?",
    "Start here. Imagine two tumor slices with the same number of immune cells. In one, cells are scattered. In the other, they form organized neighborhoods. What would a simple count miss?",
    "3–6, 16, 21",
    [
      [
        "Read a tissue slice",
        "A tumor contains cancer cells, immune cells, blood vessels and supporting tissue called stroma. Together they form the tumor microenvironment. A lymphocyte is an immune cell. B cells can develop into antibody producers. Some T cells help B cells, while others can kill abnormal cells.",
      ],
      [
        "Find the structure",
        "A tertiary lymphoid structure (TLS) is a local gathering of immune cells that develops in tissue such as a tumor during persistent inflammation. It can resemble part of a lymph node. An early TLS may have little internal organization. A dense patch alone is a clue that needs checking.",
      ],
      [
        "Keep three questions separate",
        "How many structures are there? Where are they relative to tumor tissue? How organized is each one? A TLS deep in the tumor can still be early. “Tertiary” describes where the immune structure arose, not cancer stage III.",
      ],
      [
        "Count the right thing",
        "In the spatial study, 255 people contributed 340 tumor samples across 12 cancer types. The team identified 695 TLSs. One person can contribute several samples and one sample can contain several structures. Treating all 695 as independent patients would exaggerate the evidence.",
      ],
    ],
    "214 inside • 231 near • 250 distant",
    "IT means entirely inside the tumor. PT means outside but within 200 micrometers (0.2 mm) of the tumor. DT means farther away. These are structure counts. In 36 glioblastoma samples the authors detected none. A thin slice can miss a three-dimensional structure, so this cannot rule out TLSs in glioblastoma.",
    [
      [
        1,
        37,
        "Compare C and E. C counts samples with or without a TLS. E sorts individual TLSs by location. Why do the denominators differ?",
      ],
    ],
  ],
  [
    "Maturation",
    "How organized is the neighborhood?",
    "Learn to read the architecture first. Then use gene activity to infer which structures look alike.",
    "5–8, 20–22",
    [
      [
        "Three patterns",
        "E means early, a loose aggregate. P means primary follicle-like, with separate B and T zones and a supporting mesh of follicular dendritic cells (FDCs). S means secondary follicle-like, with a germinal center (GC) where B cells can multiply and undergo selection. The authors group P and S as mature. These snapshots do not track one structure over time.",
      ],
      [
        "Measure RNA in place",
        "Genes can be copied into RNA. Spatial transcriptomics (ST) measures these messages while retaining tissue coordinates. A measurement spot can mix cells. The team enhanced resolution with iStar, scored a set of TLS genes, smoothed and clustered the map and separated connected regions. They checked B and T markers (MS4A1 and CD3D) and had pathologists review the regions.",
      ],
      [
        "Two clustering decisions",
        "After log transformation and per-gene standardization, the team summarized each marker by its 95th percentile within a TLS. This captures strong localized signals. K-means groups similar observations around their nearest average. First, CR2 and FCER2 separated early from mature. Within mature structures, MKI67 and BCL6 separated P from S. A single high marker is insufficient.",
      ],
      [
        "Check against another measurement",
        "Protein imaging on matching or neighboring sections showed CD21-positive networks in P and S. In clear cell kidney cancer, more antibody-secreting cells appeared in and around mature structures. Mature niches also showed regulatory signals. An active immune environment can contain both stimulation and restraint.",
      ],
    ],
    "379 E • 215 P • 101 S",
    "Of 695 structures, 316 were mature (45.5%). S alone made up 14.5% of all TLSs and about 32% of mature ones. Larger structures tended to be more mature, but size was not the classifier.",
    [
      [
        2,
        38,
        "Compare B with D. Look for a follicular network in P and S, then look for GC features in S.",
      ],
      [
        3,
        40,
        "In B, follow the dashed boundaries. Are all antibody-secreting cells inside them? Compare early and mature regions.",
      ],
    ],
  ],
  [
    "Distance",
    "What changes as you move away?",
    "Read a tissue map like a graph. The horizontal axis is distance, not time.",
    "8–10, 24–26",
    [
      [
        "Choose the origin",
        "Level 1 measured the gap to the tumor edge. Here the origin is the center of an intra-tumoral TLS. The authors kept tumor spots and rescaled radial distances from nearest (0) to farthest (1). A value of 0.5 is halfway through that range. It has no universal length.",
      ],
      [
        "Turn genes into curves",
        "A pathway is a group of related biological activities. AUCell scores whether genes in a set rank near the top of a spot’s expression list. The authors fitted smooth curves using natural splines with three degrees of freedom, then standardized each pathway. A negative z-score means below its own average.",
      ],
      [
        "Read both directions",
        "Interferon responses and antigen presentation tended to be strongest near TLSs. Programs linked to division and invasion, including MYC and epithelial-to-mesenchymal transition (EMT), tended to rise farther away. Near TLSs in normal-appearing tissue, immune gradients persisted while those tumor-associated gradients were absent.",
      ],
      [
        "Ask what else could explain it",
        "In lung adenocarcinoma, Xenium imaging placed CXCR3 RNA in TLS cores and CXCL10/11 nearby. This fits a possible signaling relationship. RNA proximity cannot establish binding or show which cells changed first. Cell mixtures or pre-existing inflammation could also shape a gradient.",
      ],
    ],
    "Near and far are relative",
    "A cross-section compares places at one time. It cannot tell us whether the TLS changed the tumor, the local tumor environment attracted immune cells, or a third factor influenced both.",
    [
      [
        4,
        42,
        "Trace a row in C from nearby to distant. Compare this with the spatial layout in F and G. Which panels support location and which describe pathway activity?",
      ],
    ],
  ],
  [
    "AI & evidence",
    "Can a slide stand in for an RNA map?",
    "Follow the path from a stained tissue image to a prediction. Then stress-test what accuracy means.",
    "9–12, 26–29",
    [
      [
        "Start with cancer context",
        "In colorectal samples, S appeared more common at higher grades (p = 0.058, above a conventional 0.05 cutoff). In liver cancer, S appeared predominantly among hepatitis B positive cases. No S was detected in the small bladder spatial series. Small subgroups and many comparisons make these leads worth testing again.",
      ],
      [
        "From slides to labels",
        "Hematoxylin and eosin (H&E) staining reveals tissue structure. HookNet-TLS located candidate TLSs on whole slides. YOLOv8 classified extracted regions as E or mature, then mature regions as P or S. Across six Cancer Genome Atlas (TCGA) cohorts and four therapy cohorts, the paper reports 3,071 slides and 25,088 TLSs.",
      ],
      [
        "Training and testing",
        "The model development set contained 10,125 TLS images from lung squamous, bladder and kidney cancers. The authors used pathologist labels, an 80/20 image split and image variations such as color changes. Ask whether all images from one patient remained in one split. Related images can inflate test results.",
      ],
      [
        "Compare references",
        "Against 695 spatially annotated TLSs, reported accuracy was 91.4% for E versus mature and 94.7% for P versus S. ROC areas were 0.908 and 0.928, measuring ranking over thresholds. These are separate tasks. A mature TLS wrongly called E never reaches step two. Neither figure measures the ability to find every TLS on a slide.",
      ],
    ],
    "Accuracy depends on the mix",
    "Recall asks how many real positives were found. Precision asks how many positive calls were right. A rare class can have low precision even with high recall and specificity. Try changing prevalence alone.",
    [
      [
        5,
        44,
        "Compare the clinical annotations and TLS counts across patients. What might vary together with grade?",
      ],
      [
        6,
        46,
        "Follow A from slide to two classification steps. Compare C and D for stage patterns. Do all cancer types have to follow the combined trend?",
      ],
    ],
  ],
  [
    "Statistics",
    "Does the full mix tell us more?",
    "Rebuild the logic of the composite score. Practice defending the strongest conclusion the data support.",
    "11–16, 29–30, 47",
    [
      [
        "Why count all three?",
        "Two samples with counts (6,1,0) and (6,5,4) are both TLS-positive and E is the largest single class in both. Yet they have 1 versus 9 mature structures. Presence and dominant class gave inconsistent survival separation across the six TCGA cohorts.",
      ],
      [
        "Build a score within each cancer",
        "For TLS-positive samples, transform every count x to ln(1+x) to compress large counts. Subtract that column’s mean and divide by its standard deviation. Principal component analysis (PCA) finds a direction of greatest variation in these three columns, then a second perpendicular direction. A sample’s coordinates are PC1 and PC2. No survival labels enter PCA.",
      ],
      [
        "Combine and split",
        "Score = v₁ × PC1 + v₂ × PC2, where each v is the fraction of variance explained. The paper describes a median split. C1 was enriched in P and S and C2 in E. Component signs can flip, so inspect the actual group composition. Page 12 describes TLS-positive cases. Page 29 assigns zero to TLS-negative samples and refers to all samples for splitting. Verify inclusion and tie rules before reproducing the analysis.",
      ],
      [
        "Interpret survival",
        "Kaplan–Meier curves estimate the fraction alive over time. Censored people contribute until follow-up ends. A Cox model compares event rates among people still at risk, here adjusting for stage. C1 had better overall survival than C2 across six cohorts. Stage adjustment helps, but other differences may remain.",
      ],
      [
        "Separate prognosis from treatment benefit",
        "In ovarian clear cell cancer treated with checkpoint blockade, baseline mature TLS enrichment was associated with longer survival. On-treatment differences were not significant. In three other ovarian or breast cohorts, responders tended to have more mature TLSs, particularly P. To establish treatment-specific benefit, test whether the treatment effect differs by marker group in a suitable controlled study.",
      ],
    ],
    "What would you test next?",
    "Freeze the scoring procedure, component orientation and cutoff in a development cohort. Evaluate new patients at other sites, check calibration and added value beyond stage, and compare sampled sections. Repeated measurements could clarify timing.",
    [
      [
        6,
        46,
        "Compare E with G. Read the groups and axes before the p-values. Use F to explain the difference, then compare the endpoints in H–O.",
      ],
    ],
  ],
];
const quiz = [
  [
    [
      "Two samples contain equal numbers of B and T cells. What could still differ?",
      "How the cells are grouped",
      "Whether their counts are equal",
      "Their combined cell total",
      "Spatial arrangement adds information beyond counts.",
    ],
    [
      "What does 695 count?",
      "Individual structures",
      "Patients",
      "Cancer types",
      "255 patients supplied 340 samples across 12 cancers.",
    ],
    [
      "A TLS is entirely outside, 180 μm from tumor. Which label fits?",
      "PT",
      "IT",
      "DT",
      "Outside and within 200 μm means peri-tumoral.",
    ],
    [
      "Which conclusion fits zero detections in 36 glioblastoma samples?",
      "None detected in these samples",
      "Glioblastoma prevents TLS formation",
      "All slides were technically invalid",
      "Sampling and detection limits matter.",
    ],
  ],
  [
    [
      "Strong FDC pattern with no developed GC suggests which label?",
      "P",
      "S",
      "E",
      "P has a supporting network. S also has GC features.",
    ],
    [
      "Which pair was used at the second split?",
      "BCL6 and MKI67",
      "CR2 and FCER2",
      "CD3D and MS4A1",
      "The second split looks for GC-associated activity among mature structures.",
    ],
    [
      "How many mature structures were in the atlas?",
      "316",
      "101",
      "594",
      "Add P and S, 215 + 101.",
    ],
    [
      "What strengthens the RNA classification?",
      "Matching protein architecture",
      "Replotting the same RNA values",
      "Assigning unique identifiers",
      "An independent measurement can test agreement across technologies.",
    ],
  ],
  [
    [
      "Distance 1 on the gradient means what?",
      "Farthest included spot",
      "One micrometer",
      "One year later",
      "Distances were rescaled for comparison.",
    ],
    [
      "Which signal typically fell with distance?",
      "Interferon response",
      "MYC program",
      "EMT program",
      "Immune-related scores tended to peak near a TLS.",
    ],
    [
      "What persisted in normal-appearing tissue?",
      "Immune gradients",
      "All tumor proliferation gradients",
      "Evidence of drug efficacy",
      "The comparison helps separate shared immune patterns from tumor-specific ones.",
    ],
    [
      "What does nearby ligand and receptor RNA establish?",
      "Spatial compatibility",
      "Direct binding",
      "Causal direction",
      "The molecules could interact, but expression alone cannot show that they did.",
    ],
  ],
  [
    [
      "Which tool located candidate TLSs?",
      "HookNet-TLS",
      "PCA",
      "Kaplan–Meier",
      "YOLOv8 then classified the extracted regions.",
    ],
    [
      "A model calls all 100 regions early. Five are mature. What is mature recall?",
      "0%",
      "95%",
      "5%",
      "It misses every mature structure despite 95% accuracy.",
    ],
    [
      "Of 20 positive calls, 15 are correct. What is precision?",
      "75%",
      "25%",
      "Cannot tell without all negatives",
      "Divide 15 correct positive calls by 20 total positive calls.",
    ],
    [
      "Why avoid putting one patient in both training and testing?",
      "Related tissue patterns could inflate performance",
      "It makes staining impossible",
      "It removes every rare class",
      "A held-out person is a stronger test of generalization than a related image.",
    ],
  ],
  [
    [
      "What determines PCA directions?",
      "Variation among transformed counts",
      "Which patients died",
      "Therapy response",
      "PCA here is unsupervised. Outcome comparisons follow grouping.",
    ],
    [
      "Which group was enriched for P and S?",
      "C1",
      "C2",
      "All TLS-negative cases",
      "C1 also showed better observed overall survival.",
    ],
    [
      "A Cox model adjusts for stage. What remains possible?",
      "Confounding by unmeasured factors",
      "Proof that changing TLSs saves lives",
      "Identical risks across cancers",
      "Adjustment addresses modeled variables under assumptions.",
    ],
    [
      "What best tests treatment-specific benefit?",
      "A treatment-by-marker interaction in a controlled trial",
      "Survival in one treated group alone",
      "High image classification accuracy",
      "Compare treatment effects between marker groups. Prognostic association alone is insufficient.",
    ],
  ],
];
const oral = [
  [
    [
      "Explain this study to a friend in 30 seconds.",
      "Tumors can contain local immune gatherings. Researchers mapped their organization and location, then used routine slides to count different types. The mix was linked to survival in several cancers. We still do not know whether changing that mix would improve survival.",
    ],
    [
      "Why can’t you divide 695 by 255 to get the percent of patients with TLSs?",
      "One person may contribute many structures. You need the number of distinct patients with at least one detected TLS, divided by all assessed patients.",
    ],
    [
      "How could two sections disagree?",
      "A three-dimensional follicle can be cut through its center or its edge. A section might miss the GC or the whole TLS. Compare serial sections.",
    ],
  ],
  [
    [
      "Explain the two decisions without gene names.",
      "First ask whether a supporting follicular network is evident. If absent, favor early. If present, look for a germinal center to distinguish secondary from primary follicle-like.",
    ],
    [
      "Why use a 95th percentile? What could go wrong?",
      "A localized bright region might be diluted in a mean. An upper percentile retains that signal but can be affected by artifacts or miss extremely small regions. Test alternative summaries against protein imaging.",
    ],
    [
      "Why does more antibody-related activity not prove tumor killing?",
      "The cells and transcripts suggest antibody production. Specificity, effective tumor recognition and functional impact require separate evidence. Regulatory programs can coexist.",
    ],
  ],
  [
    [
      "Sketch Figure 4 from memory.",
      "Put normalized radial distance on x and relative pathway score on y. Draw interferon high near and lower far, MYC lower near and higher far. Mention the normal-tissue comparison and the absence of a causal test.",
    ],
    [
      "Why could nearby spots make a p-value misleading?",
      "Neighboring spots share cell populations and patients. Counting them as independent can understate uncertainty. Check effects across patients or resample patients as groups.",
    ],
    [
      "How can proliferation be high within S but lower nearby?",
      "Different compartments are measured. Dividing immune cells inside a GC can express MKI67 while surrounding tumor-enriched spots show lower proliferation programs relative to distant spots.",
    ],
  ],
  [
    [
      "Can you multiply 91.4% by 94.7% to get three-class accuracy?",
      "No. Early cases use only the first step. For mature cases you need success at both steps on the same routed examples. Evaluate final predictions against all three true labels in one confusion matrix.",
    ],
    [
      "What should a new hospital validate?",
      "Use independent patients, multiple scanners and blinded annotations. Evaluate localization misses separately from classification errors. Report per-class performance, uncertainty and subgroup differences.",
    ],
    [
      "Is a colorectal grade trend at p = 0.058 a discovery?",
      "It falls above a conventional 0.05 threshold. Report it as exploratory, include effect sizes and uncertainty, account for multiple comparisons and seek independent replication.",
    ],
  ],
  [
    [
      "Why might a median split fail at another hospital?",
      "Case mix changes the median. Refitting PCA can also rotate or reverse components. Lock preprocessing, directions and threshold before external evaluation. Compare with retaining a continuous score.",
    ],
    [
      "How can more advanced tumors have mature TLSs yet C1 show better survival?",
      "The stage pattern varied by cancer and is a different comparison from prognosis among individuals. More aggressive disease can coexist with stronger immune engagement. Stage-adjusted associations still allow residual confounding.",
    ],
    [
      "Give a defensible journal club conclusion.",
      "A spatial atlas linked TLS organization to distinct immune neighborhoods. Routine histology extended profiling to larger cohorts. The count-based composite separated survival more consistently than simple categories in the reported cohorts. Sampling, retrospective associations and uncertain transportability limit clinical claims.",
    ],
  ],
];
let L = 0,
  T = 0,
  state = { q: {}, runs: {}, notes: {}, rated: {} },
  key = "spatialBioLab1";
try {
  state = JSON.parse(localStorage.getItem(key)) || state;
} catch {}
function saveState() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    $("save").textContent = "Progress saved in this browser.";
  } catch {
    $("save").textContent = "Session only. Browser storage unavailable.";
  }
  $("progress").textContent =
    Object.values(state.q).filter((x) => x === 0).length +
    " / 20 correct   ·   " +
    Object.keys(state.runs).length +
    " / 5 labs run   ·   " +
    Object.values(state.rated).filter(Boolean).length +
    " / 15 explained";
}
function resetAll() {
  if (confirm("Clear only lab answers, oral notes and lab progress?")) {
    state = { q: {}, runs: {}, notes: {}, rated: {} };
    openTab(0, 4);
  }
}
const btn = (s, f, c = "") =>
    `<button class="${c}" onclick="${f}">${s}</button>`,
  box = (s, c = "note") => `<div class="${c}">${s}</div>`,
  tabs = ["Learn", "Simulate", "Practice", "Explain"];
function openTab(l, t) {
  if (location.hash !== "#lab/" + (l + 1) + "/" + t) {
    location.hash = "#lab/" + (l + 1) + "/" + t;
    return;
  }
  L = l;
  T = t;
  saveState();
  let d = lessons[L];
  $("levels").innerHTML = lessons
    .map((x, i) =>
      btn(
        "<small>Level 0" +
          (i + 1) +
          "</small>" +
          x[0] +
          '<div class=track><div style="width:' +
          25 * quiz[i].filter((q, j) => state.q[i + "-" + j] === 0).length +
          '%"></div></div>',
        `openTab(${i},4)`,
        i === L ? "active" : "",
      ),
    )
    .join("");
  $("head").innerHTML = "<h1>" + d[1] + "</h1>" + d[2];
  $("tabs").innerHTML = [4, 5, 1, 2, 3, 0]
    .map((i) =>
      btn(
        ["Read", "Simulate", "Practice", "Explain", "Visual", "Python"][i],
        "openTab(L," + i + ")",
        T === i ? "active" : "",
      ),
    )
    .join("");
  $("next").innerHTML =
    (T || L ? btn("← Back", T ? "openTab(L,T-1)" : "openTab(L-1,3)") : "") +
    btn(
      T < 3
        ? tabs[T + 1] + " →"
        : L < 4
          ? "Level " + (L + 2) + " →"
          : "Review all levels",
      T < 3 ? "openTab(L,T+1)" : L < 4 ? "openTab(L+1,0)" : "review()",
      "go",
    );
  if (T >= 4) {
    visual(T === 5);
    window.scrollTo(0, 0);
    return;
  }
  if (!T)
    $("body").innerHTML =
      `<div class=grid><article><small>Reading guide · pp. ${d[3]}</small>${d[4].map((a) => "<h2>" + a[0] + "</h2><p>" + a[1] + "</p>").join("")}</article><aside><small>Paper finding</small><h2>${d[5]}</h2>${d[6]}${d[7].map(([n, p, s]) => "<hr><h3>Figure " + n + "</h3><p>" + s + "</p>" + btn("Inspect original ↗", "showFig(" + p + ")")).join("")}</aside></div>`;
  if (T === 0)
    $("next").innerHTML = btn("Explore diagram", "openTab(L,4)", "go");
  if (T === 1) lab();
  if (T === 2) practice();
  if (T === 3) explain();
  window.scrollTo(0, 0);
}
function showFig(p) {
  let fig = [37, 38, 40, 42, 44, 46].indexOf(p) + 1;
  window.open(
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC13656019/#F" + fig,
    "_blank",
    "noopener",
  );
}
function practice() {
  $("body").innerHTML =
    "<small>Choose an answer · retry any missed question</small>" +
    quiz[L].map(
      (q, i) => '<article style="margin:12px 0" id="q' + i + '"></article>',
    ).join("");
  quiz[L].forEach((q, i) => question(i));
}
function question(i) {
  let q = quiz[L][i],
    k = L + "-" + i,
    a = state.q[k];
  $("q" + i).innerHTML =
    "<b>" +
    (i + 1) +
    ". " +
    q[0] +
    "</b>" +
    [0, 1, 2]
      .map((j) => (j + i + L * 2 + 1) % 3)
      .map((j) =>
        btn((a === j ? "● " : "") + q[j + 1], `answer(${i},${j})`, "choice"),
      )
      .join("") +
    (a === undefined
      ? ""
      : box(
          (a === 0 ? "Correct. " : "Try again. ") + q[4],
          a === 0 ? "note" : "warn",
        ));
}
function answer(i, j) {
  state.q[L + "-" + i] = j;
  saveState();
  question(i);
  $("levels").children[L].querySelector(".track div").style.width =
    25 * quiz[L].filter((q, n) => state.q[L + "-" + n] === 0).length + "%";
}
function explain() {
  $("body").innerHTML =
    "<small>Oral exam · speak for 45 seconds, then compare</small>" +
    oral[L].map(
      ([q, a], i) =>
        `<article style="margin:12px 0"><h3>${q}</h3><textarea aria-label="Your answer ${i + 1}" placeholder="Optional notes in your own words…" oninput="state.notes[L+'-'+${i}]=this.value;saveState()"></textarea><details><summary>Compare with a model answer</summary><p>${a}</p>Did you give a clear answer, cite evidence and name a limitation?<label><input type=checkbox ${state.rated[L + "-" + i] ? "checked" : ""} onchange="state.rated[L+'-'+${i}]=this.checked;saveState()"> I can explain this without notes</label></details></article>`,
    ).join("");
  $("body")
    .querySelectorAll("textarea")
    .forEach((e, i) => (e.value = state.notes[L + "-" + i] || ""));
}
function review() {
  if (location.hash !== "#review") {
    location.hash = "#review";
    return;
  }
  $("body").innerHTML =
    "<article><h2>Readiness check</h2>" +
    lessons
      .map(
        (d, i) =>
          "<h3>" +
          d[0] +
          "</h3><div class=row>" +
          [
            state.runs[i] ? "Rerun lab" : "Start lab",
            quiz[i].filter((_, j) => state.q[i + "-" + j] === 0).length +
              "/4 correct",
            oral[i].filter((_, j) => state.rated[i + "-" + j]).length +
              "/3 explained",
          ]
            .map((s, j) => btn(s, `openTab(${i},${j + 1})`))
            .join("") +
          "</div>",
      )
      .join("") +
    box(
      "Final challenge • In two minutes, connect Figures 1–6. State the question, identify both datasets, explain two classification steps, interpret one spatial finding and one survival finding, then propose a validation study.",
    ) +
    "</article>";
  $("next").innerHTML = btn("Back to start", "openTab(0,4)");
  window.scrollTo(0, 0);
}
const labs = [
  [
    "Place a TLS",
    "Move the whole cluster outside the tumor. Predict the label at 200 μm and again at 201 μm.",
    [
      ["Position", ["Inside", "Outside"], 1],
      ["Outside gap (μm)", 0, 400, 200],
    ],
    "At 200 it is PT. At 201 it is DT. Inside it is IT regardless of the gap slider. The drawing assumes the entire TLS lies on one side of the boundary.",
  ],
  [
    "Classify a hidden sample",
    "Run the default. Then raise both GC markers to 9. Finally lower both FDC markers to 1. Predict the path at each step.",
    [
      ["CR2", 0, 10, 8],
      ["FCER2", 0, 10, 7],
      ["MKI67", 0, 10, 2],
      ["BCL6", 0, 10, 2],
    ],
    "Expect P, then S, then E. With weak FDC evidence the second gate is skipped. Contradictory markers warrant review. These invented 0–10 features stand in for percentile summaries, with no universal clinical cutoffs.",
  ],
  [
    "Sample the neighborhood",
    "Compare distance 0 with 100%. Then switch tissue and repeat. Which trend disappears?",
    [
      ["Tissue", ["Tumor", "Normal-appearing"], 0],
      ["Relative distance (%)", 0, 100, 25],
      ["Measurement noise", 0, 40, 8],
    ],
    "Immune activity falls in both. The rising proliferation pattern disappears in normal tissue. Try high noise. Single spots can disagree with the overall trend. These illustrative curves use invented scores, not measured effect sizes.",
  ],
  [
    "Audit 1,000 predictions",
    "Treat mature as positive. Lower prevalence to 5% while leaving sensitivity and specificity unchanged. Predict what happens to precision.",
    [
      ["Mature prevalence (%)", 1, 99, 45],
      ["Sensitivity / recall (%)", 0, 100, 90],
      ["Specificity (%)", 0, 100, 92],
    ],
    "At 5%, there are 45 true positives and 76 false positives, so precision is only 37%. Specificity is the fraction of early structures correctly called early. This simulates the first decision only, with rounded counts.",
  ],
  [
    "Recompute the composite",
    "Compare counts (6,1,0) with (6,5,4). Then include the four zero-count samples in the median. Watch the score and cutoff separately.",
    [
      ["E count", 0, 20, 6],
      ["P count", 0, 20, 1],
      ["S count", 0, 20, 0],
      ["Median population", ["TLS-positive only", "Include TLS-negative"], 0],
    ],
    "The dominant class remains E but the profile changes. Inclusion of zeros can shift the median without changing the positive-only PCA. The high and low halves are sandbox labels. Never assign a paper C1 or C2 label from this invented cohort.",
  ],
];
function lab() {
  let d = labs[L];
  $("body").innerHTML =
    `<div class=grid><article><small>Interactive lab · synthetic data</small><h2>${d[0]}</h2><p>${d[1]}</p>${d[2].map(([name, min, max, v], i) => "<label>" + name + (Array.isArray(min) ? "<br><select id=x" + i + ' onchange="dirty()">' + min.map((s, j) => "<option value=" + j + (max === j ? " selected" : "") + ">" + s + "</option>").join("") + "</select>" : "<output id=o" + i + ">" + v + "</output><input type=range min=" + min + " max=" + max + " value=" + v + " id=x" + i + " oninput=\"document.getElementById('o" + i + "').value=this.value;dirty()\">") + "</label>").join("")}<div class=row>${btn("Run simulation", "runLab()", "go")}${btn("Reset inputs", "lab()")}</div></article><aside id=result aria-live=polite></aside></div><details><summary>Check the challenge</summary><p>${d[3]}</p></details>`;
  dirty();
}
function dirty() {
  $("result").innerHTML =
    "<small>Prediction first</small><h3>What do you expect?</h3>Choose your settings and press Run simulation.";
  if (!L) $("x1").disabled = $("x0").value === "0";
}
const teal = "#147064",
  rust = "#b54f29",
  blue = "#5264a4",
  svg = (s, h = 240) => `<svg viewBox="0 0 360 ${h}">${s}</svg>`,
  dot = (x, y, c, r = 4) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
  line = (x, y, u, v, c = "#829996", w = 1) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}"/>`,
  txt = (x, y, s, c = "#183537") =>
    `<text x="${x}" y="${y}" font-size="14" fill="${c}">${s}</text>`,
  seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)),
  sum = (a) => a.reduce((x, y) => x + y, 0),
  avg = (a) => sum(a) / a.length,
  fmt = (x) => x.toFixed(2),
  pct = (a, b) => (b ? ((100 * a) / b).toFixed(1) + "%" : "undefined"),
  table = (rows) =>
    "<table>" +
    rows
      .map(
        (r) => "<tr>" + r.map((s) => "<td>" + s + "</td>").join("") + "</tr>",
      )
      .join("") +
    "</table>";
function runLab() {
  let [a, b, c, d] = labs[L][2].map((_, i) => +$("x" + i).value),
    s = "";
  state.runs[L] = true;
  saveState();
  if (!L) {
    let x = a ? 150 + 0.43 * b : 60;
    s =
      "<h2>" +
      (!a ? "IT · inside" : b <= 200 ? "PT · near" : "DT · distant") +
      "</h2>" +
      svg(
        '<rect width="120" height="180" rx="8" fill="#f3ccbc"/>' +
          seq(46, (i) =>
            dot(10 + ((i * 37) % 101), 10 + ((i * 47) % 141), "#d9a598", 7),
          ).join("") +
          line(120, 0, 120, 180, rust, 2) +
          line(206, 0, 206, 180) +
          txt(7, 174, "Tumor") +
          txt(173, 203, "200 μm") +
          dot(x, 80, "white", 30) +
          seq(34, (i) =>
            dot(
              x + Math.sqrt(i) * 4 * Math.cos(i * 2.4),
              80 + Math.sqrt(i) * 4 * Math.sin(i * 2.4),
              i % 2 ? teal : blue,
              3.5,
            ),
          ).join("") +
          (a ? line(120, 80, x - 30, 80, rust, 3) : ""),
        220,
      ) +
      "Green and blue dots represent B and T cells. The orange boundary marks the tumor edge. The thin gray line marks 200 μm. " +
      (a
        ? "The nearest edge is " + b + " μm outside the tumor."
        : "The whole structure sits within tumor tissue.");
  }
  if (L === 1) {
    let ref = [
        [1, 1, 1, 2],
        [2, 2, 3, 2],
        [1, 3, 1, 1],
        [3, 1, 4, 1],
        [7, 7, 2, 1],
        [8, 9, 1, 3],
        [9, 7, 3, 2],
        [8, 7, 8, 8],
        [9, 9, 7, 9],
        [7, 9, 9, 7],
      ],
      q = [a, b, c, d];
    function cluster(data, k) {
      let pts = data.map((r) => r.slice(k, k + 2)),
        cent = [
          [1, 1],
          [9, 9],
        ],
        dist = (r, z) => (r[0] - z[0]) ** 2 + (r[1] - z[1]) ** 2,
        assign = (r) => +(dist(r, cent[1]) < dist(r, cent[0])),
        ids;
      for (let t = 0; t < 12; t++) {
        ids = pts.map(assign);
        cent = cent.map((z, j) =>
          z.map((_, i) =>
            avg(pts.filter((r, h) => ids[h] === j).map((r) => r[i])),
          ),
        );
      }
      let point = q.slice(k, k + 2),
        hi = assign(point);
      s +=
        "<h3>" +
        (k ? "2 · GC" : "1 · FDC") +
        " signal → " +
        (hi ? "high" : "low") +
        "</h3>" +
        svg(
          line(40, 10, 40, 160) +
            line(40, 160, 330, 160) +
            txt(7, 15, "10") +
            txt(18, 166, "0") +
            txt(310, 178, "10") +
            txt(125, 186, k ? "MKI67 →" : "CR2 →") +
            txt(43, 14, k ? "↑ BCL6" : "↑ FCER2") +
            pts
              .map((r, i) =>
                dot(40 + 29 * r[0], 160 - 15 * r[1], ids[i] ? teal : blue, 6),
              )
              .join("") +
            dot(40 + 29 * point[0], 160 - 15 * point[1], rust, 10) +
            dot(40 + 29 * point[0], 160 - 15 * point[1], "white", 4),
          192,
        ) +
        "Distances to low / high centers: " +
        cent.map((z) => fmt(Math.sqrt(dist(point, z)))).join(" / ");
      return [hi, data.filter((r, i) => ids[i])];
    }
    let [m, mat] = cluster(ref, 0),
      label = m ? (cluster(mat, 2)[0] ? "S" : "P") : "E";
    s =
      "<h2>" +
      label +
      "-TLS</h2>Orange ring = your sample. Blue and green = low and high reference clusters." +
      s +
      "<p>Two-means clustering uses 10 invented references at step one and the mature subset at step two. Your sample goes to the nearest center. Exact ties go low.</p>";
  }
  if (L === 2) {
    let y = (i, j) => (j ? (a ? 43 : 18 + 63 * i) : 88 - 65 * i),
      plot =
        line(20, 10, 20, 190) +
        line(20, 190, 338, 190) +
        txt(20, 212, "Near · 0") +
        txt(278, 212, "Far · 1") +
        line(20 + b * 3.1, 10, 20 + b * 3.1, 190);
    for (let j = 0; j < 2; j++) {
      let color = j ? rust : teal;
      plot +=
        line(20, 190 - 1.8 * y(0, j), 330, 190 - 1.8 * y(1, j), color, 3) +
        seq(32, (i) =>
          dot(
            20 + i * 10,
            190 -
              1.8 *
                Math.min(
                  100,
                  Math.max(
                    0,
                    y(i / 31, j) +
                      c * Math.sin(i * 72.3 + j * 4) * Math.cos(i * 1.47),
                  ),
                ),
            color,
            3,
          ),
        ).join("") +
        dot(20 + 3.1 * b, 190 - 1.8 * y(b / 100, j), color, 7);
    }
    s =
      "<h2>Distance " +
      fmt(b / 100) +
      "</h2>" +
      svg(plot, 220) +
      '<b style="color:' +
      teal +
      '">Immune · ' +
      fmt(y(b / 100, 0)) +
      '</b><br><b style="color:' +
      rust +
      '">Proliferation · ' +
      fmt(y(b / 100, 1)) +
      "</b><p>Vertical scale 0–100 in arbitrary units. Lines show the assumed trends. Dots add repeatable noise. The selected values come from the lines.</p>";
  }
  if (L === 3) {
    let p = 10 * a,
      n = 1000 - p,
      tp = Math.round((p * b) / 100),
      tn = Math.round((n * c) / 100),
      fp = n - tn,
      fn = p - tp;
    s =
      "<h2>" +
      pct(tp, tp + fp) +
      " precision</h2>" +
      table([
        ["Actual ↓", "Called mature", "Called E"],
        ["Mature", tp, fn],
        ["E", fp, tn],
      ]) +
      "<p>Of " +
      (tp + fp) +
      " mature calls, " +
      tp +
      " are right.</p>" +
      table([
        ["Accuracy", pct(tp + tn, 1000)],
        ["Recall", pct(tp, p)],
        ["F1", pct(2 * tp, 2 * tp + fp + fn)],
      ]) +
      "<p>F1 combines precision and recall. It equals twice the true positives divided by twice the true positives plus both kinds of errors.</p>";
  }
  if (L === 4) s = pca([a, b, c], d);
  $("result").innerHTML = "<small>Simulation output</small>" + s;
}
function pca(q, all) {
  let data = [
      [9, 1, 0],
      [8, 0, 1],
      [7, 2, 0],
      [3, 0, 0],
      [5, 1, 0],
      [12, 3, 1],
      [4, 5, 2],
      [2, 6, 1],
      [1, 8, 5],
      [3, 10, 4],
      [4, 7, 6],
      [8, 8, 3],
    ],
    pos = sum(q) > 0;
  if (pos) data.push(q);
  let logs = data.map((r) => r.map(Math.log1p)),
    z = logs.map((r) =>
      r.map((x, i) => {
        let col = logs.map((a) => a[i]),
          m = avg(col);
        return (
          (x - m) /
          Math.sqrt(sum(col.map((y) => (y - m) ** 2)) / (col.length - 1))
        );
      }),
    ),
    prod = (u, v) => sum(u.map((x, i) => x * v[i])),
    cov = seq(3, (i) =>
      seq(3, (j) => sum(z.map((r) => r[i] * r[j])) / (z.length - 1)),
    ),
    mul = (u) => cov.map((r) => prod(r, u)),
    unit = (u) => u.map((x) => x / Math.hypot(...u));
  function axis(first) {
    let v = [0.37, 0.52, 0.81];
    for (let i = 0; i < 150; i++) {
      let w = mul(v);
      if (first) {
        let t = prod(w, first);
        w = w.map((x, j) => x - t * first[j]);
      }
      v = unit(w);
    }
    return v[1] + v[2] < 0 ? v.map((x) => -x) : v;
  }
  let u = axis(),
    v = axis(u),
    w1 = prod(u, mul(u)) / 3,
    w2 = prod(v, mul(v)) / 3,
    scores = z.map((r) => w1 * prod(r, u) + w2 * prod(r, v)),
    mine = pos ? scores.at(-1) : 0,
    arr = scores
      .concat(all ? Array(pos ? 4 : 5).fill(0) : [])
      .sort((x, y) => x - y),
    mid = avg([
      arr[Math.floor(arr.length / 2)],
      arr[Math.floor((arr.length - 1) / 2)],
    ]),
    r = z.at(-1);
  return (
    "<h2>" +
    fmt(mine) +
    " · " +
    (!pos && !all ? "excluded" : mine >= mid ? "upper half" : "lower half") +
    "</h2>Median " +
    fmt(mid) +
    " across " +
    arr.length +
    " samples. Ties go up." +
    svg(
      line(20, 65, 340, 65) +
        line(180 + mid * 33, 15, 180 + mid * 33, 90, rust, 2) +
        arr
          .map((x, i) => dot(180 + x * 33, 56 - (i % 4) * 11, teal, 4))
          .join("") +
        (pos || all ? dot(180 + mine * 33, 75, rust, 7) : "") +
        txt(16, 108, "Lower") +
        txt(286, 108, "Higher"),
      120,
    ) +
    "Orange line = median. Orange dot = your sample if included." +
    (pos
      ? table([
          ["Input", "E", "P", "S"],
          ["ln(1+x)", ...logs.at(-1).map(fmt)],
          ["z", ...r.map(fmt)],
          ["PC1 axis", ...u.map(fmt)],
          ["PC2 axis", ...v.map(fmt)],
        ]) +
        "<p>" +
        fmt(w1) +
        " × (" +
        fmt(prod(r, u)) +
        ") + " +
        fmt(w2) +
        " × (" +
        fmt(prod(r, v)) +
        ") ≈ " +
        fmt(mine) +
        "</p>"
      : "<p>No TLSs. Score set to zero outside PCA.</p>") +
    "<details><summary>Inspect the calculation</summary>Each run refits PCA on 12 fictional positive samples plus yours if positive. We orient each axis so its P and S coefficients sum to a nonnegative value. Multiply each z by its matching axis coefficient and sum to obtain a PC coordinate. Weights are fractions of total variance. Display values are rounded. Four additional negative samples are optional." +
    table([
      ["Sample", "E", "P", "S", "Score"],
      ...data.map((r, i) => [i === 12 ? "Yours" : i + 1, ...r, fmt(scores[i])]),
    ]) +
    "</details>"
  );
}
$("terms").innerHTML = Object.entries({
  Antibody:
    "A protein made by specialized B cells that recognizes a particular target.",
  Antigen: "A target recognized by the immune system.",
  "B and T cells":
    "Immune cells involved in antibody responses, coordination and killing abnormal cells.",
  Cohort: "A group of people or samples studied together.",
  Confounder:
    "A factor related to both the feature and outcome that can distort their apparent relationship.",
  FDC: "Follicular dendritic cell. Helps organize a B-cell follicle and display antigens.",
  GC: "Germinal center. A region where B cells multiply and undergo selection.",
  "H&E": "Hematoxylin and eosin, dyes that make tissue architecture visible.",
  Marker: "A measured feature used as a clue to identity or activity.",
  Median:
    "The middle value after sorting, averaging the middle pair for an even count.",
  OS: "Overall survival, time from a defined starting point to death from any cause.",
  PCA: "Principal component analysis. Summarizes variation along perpendicular axes.",
  Percentile:
    "The 95th percentile is a value at or below which roughly 95% of observations fall.",
  Prognostic:
    "Associated with an outcome. Treatment-specific prediction asks whether benefit differs between groups.",
  RNA: "Molecular messages that can indicate which genes are active.",
  ST: "Spatial transcriptomics. Maps RNA measurements to tissue locations.",
  TLS: "Tertiary lymphoid structure. A local immune aggregate outside conventional lymphoid organs.",
  μm: "Micrometer, one thousandth of a millimeter.",
  "z-score": "Number of standard deviations above or below the mean.",
})
  .map(([k, v]) => "<p><b>" + k + "</b> · " + v + "</p>")
  .join("");
const titles = [
  "Where is the immune cluster?",
  "Can you spot the germinal center?",
  "What changes with distance?",
  "Can high accuracy fool you?",
  "What gets lost in a single label?",
];
const cfg = [
  [
    ["Edge gap · μm", -150, 400, 110, "gap"],
    ["Cell grouping · %", 0, 100, 100, "grouping"],
  ],
  [["Architecture · 0 early / 1 primary / 2 secondary", 0, 2, 2, "stage"]],
  [
    ["Distance from cluster · %", 0, 100, 30, "distance"],
    ["Tissue · 0 normal / 1 tumor", 0, 1, 1, "tumor"],
  ],
  [
    ["Mature out of 100", 1, 99, 12, "mature"],
    ["Sensitivity · %", 0, 100, 90, "sensitivity"],
    ["Specificity · %", 0, 100, 92, "specificity"],
  ],
  [
    ["Early", 0, 20, 6, "early"],
    ["Primary", 0, 20, 1, "primary"],
    ["Secondary", 0, 20, 0, "secondary"],
  ],
];
const challenge = [
  "Move the cluster across the 200 μm line. Then scatter the cells. What stays the same?",
  "Slide from 0 to 2. Find the mesh first, then the gold center.",
  "Follow the white ring outward. Switch to normal tissue. Which line flattens?",
  "Set mature to 5. How many positive calls are false alarms?",
  "Try 6, 5, 4. Compare the tallest bar with the total number of mature structures.",
];
const pybody = [
  `if grouping < 100:
    print("Look for a clear boundary")
elif gap < 0:
    print("Inside")
elif gap <= 200:
    print("Near")
else:
    print("Distant")`,
  `names = ["Early", "Primary", "Secondary"]
print(names[stage])
print("Mesh", stage >= 1)
print("Germinal center", stage == 2)`,
  `x = distance / 100
immune = 88 - 65*x
growth = 18 + 63*x if tumor else 43
print("Immune", round(immune, 1))
print("Growth", round(growth, 1))`,
  `hits = (mature*sensitivity + 50) // 100
false = ((100-mature)*(100-specificity)+50) // 100
print("True calls", hits)
print("False alarms", false)
if hits + false:
    print("Precision", hits / (hits + false))`,
  `total = early + primary + secondary
mature = primary + secondary
print("Mature", mature)
if total:
    print("Mature share", mature / total)`,
];
let values = cfg.map((c) => c.map((x) => x[3])),
  drafts = [],
  stamp = 0;
const aqua = "#53e4c3",
  violet = "#aba6ff",
  gold = "#ffd073",
  salmon = "#ff9079",
  ice = "#ebf7fa",
  slate = "#9fb6c4";
function label(x, y, str, color = ice, size = 17) {
  return (
    '<text x="' +
    x +
    '" y="' +
    y +
    '" font-size="' +
    size +
    '" fill="' +
    color +
    '">' +
    str +
    "</text>"
  );
}
function ring(x, y, r, col = ice) {
  return (
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" stroke="' +
    col +
    '" stroke-width="1.7" fill="none" stroke-dasharray="5 5"/>'
  );
}
function cell(x, y, i, r = 7) {
  let color = i % 2 ? aqua : violet;
  return (
    dot(x, y, color, r) +
    dot(x - r * 0.13, y + r * 0.1, i % 2 ? "#136c68" : "#51488b", r * 0.66) +
    dot(x + r * 0.29, y - r * 0.35, ice, r * 0.13)
  );
}
function mesh(x, y) {
  return seq(12, (i) =>
    line(
      x + 68 * Math.cos(i * 0.524),
      y + 68 * Math.sin(i * 0.524),
      x + 68 * Math.cos(i * 0.524 + 2.54),
      y + 68 * Math.sin(i * 0.524 + 2.54),
      aqua,
      1.5,
    ),
  ).join("");
}
function field(x, y, r, n = 66) {
  return seq(n, (i) =>
    cell(
      x + r * Math.sqrt(i / n) * Math.cos(i * 2.4),
      y + r * Math.sqrt(i / n) * Math.sin(i * 2.4),
      i,
      r / 10,
    ),
  ).join("");
}
function showScene() {
  let [a, b, c] = values[L],
    str = "",
    answer = "",
    caption = "";
  if (!L) {
    let x = a < 0 ? 150 + a * 0.52 : 264 + a * 0.82;
    str =
      '<rect x="0" y="0" width="207" height="370" fill="#472d46"/>' +
      seq(90, (i) => {
        let x = 13 + ((i * 73) % 182),
          y = 49 + ((i * 47) % 257);
        return dot(x, y, "#774259", 12) + dot(x - 1, y, "#ad6072", 7);
      }).join("") +
      line(207, 0, 207, 370, salmon, 2) +
      line(371, 0, 371, 370, slate) +
      label(20, 29, "Tumor", ice, 18) +
      label(225, 29, "Near") +
      label(400, 29, "Distant") +
      label(220, 348, "0") +
      label(378, 348, "200 μm");
    let t = b / 100;
    str += seq(64, (i) =>
      cell(
        (x + 6.2 * Math.sqrt(i) * Math.cos(i * 2.4)) * t +
          (24 + ((i * 113) % 594)) * (1 - t),
        (181 + 6.2 * Math.sqrt(i) * Math.sin(i * 2.4)) * t +
          (51 + ((i * 127) % 258)) * (1 - t),
        i,
        5.1,
      ),
    ).join("");
    if (b === 100)
      str +=
        ring(x, 57 + 124, 57) +
        (a >= 0 ? line(207, 181, x - 57, 181, gold, 3) : "");
    answer =
      b < 100
        ? "64 cells · boundary unclear"
        : a < 0
          ? "IT · inside"
          : a <= 200
            ? "PT · near"
            : "DT · distant";
    caption =
      "32 B cells + 32 T cells. A TLS is a local immune gathering. Negative settings place it fully inside. Outside, the gap starts at the tumor edge.";
  }
  if (L === 1) {
    str =
      ring(237, 184, 146) +
      label(
        30,
        32,
        [
          "E · early",
          "P · primary follicle-like",
          "S · secondary follicle-like",
        ][a],
        ice,
        20,
      );
    if (!a)
      str +=
        field(237, 184, 129, 104) +
        line(363, 174, 423, 146, slate) +
        label(430, 150, "Mixed cells");
    else {
      str +=
        seq(70, (i) =>
          cell(
            189 + 8.6 * Math.sqrt(i) * Math.cos(i * 2.4),
            184 + 8.6 * Math.sqrt(i) * Math.sin(i * 2.4),
            1,
            7,
          ),
        ).join("") +
        mesh(189, 184) +
        seq(52, (i) =>
          cell(
            308 + 5.3 * Math.sqrt(i) * Math.cos(i * 2.4),
            184 + 12 * Math.sqrt(i) * Math.sin(i * 2.4),
            0,
            6,
          ),
        ).join("") +
        line(175, 124, 404, 72, ice) +
        label(411, 75, "B zone + FDC mesh", aqua) +
        line(320, 240, 404, 278, ice) +
        label(411, 284, "T-cell zone", violet);
      if (a === 2)
        str +=
          dot(189, 184, gold, 37) +
          seq(20, (i) =>
            dot(
              189 + 7 * Math.sqrt(i) * Math.cos(i * 2.4),
              184 + 7 * Math.sqrt(i) * Math.sin(i * 2.4),
              "#9d5727",
              4.6,
            ),
          ).join("") +
          line(225, 184, 405, 184, gold, 2) +
          label(411, 190, "Germinal center", gold);
    }
    answer = [
      "No organized follicle",
      "Mesh present",
      "Mesh + germinal center",
    ][a];
    caption =
      [
        "E · an early immune gathering.",
        "P · follicular dendritic cells (FDCs) form a supporting network.",
        "S · a germinal center is where B cells can multiply and undergo selection.",
      ][a] + " These are separate tissue snapshots.";
  }
  if (L === 2) {
    let f = a / 100,
      x = 338 + 260 * f,
      g = b ? 18 + 63 * f : 43,
      h = 88 - 65 * f;
    str =
      seq(12, (i) =>
        dot(154, 178, "hsl(176 45% " + (15 + i * 2) + "%)", 140 - i * 10),
      ).join("") +
      field(154, 178, 33, 36) +
      ring(154, 178, 35 + 104 * f) +
      label(44, 346, "Tissue · center outward") +
      line(338, 57, 338, 292, slate) +
      line(338, 292, 598, 292, slate) +
      label(332, 316, "0") +
      label(562, 316, "100%") +
      label(337, 33, "Relative activity") +
      line(338, 92, 598, 241.5, aqua, 4) +
      line(
        338,
        292 - 2.3 * (b ? 18 : 43),
        598,
        292 - 2.3 * (b ? 81 : 43),
        salmon,
        4,
      ) +
      line(x, 57, x, 292, ice) +
      dot(x, 292 - 2.3 * h, aqua, 8) +
      dot(x, 292 - 2.3 * g, salmon, 8) +
      label(340, 348, "Immune " + h.toFixed(1), aqua) +
      label(491, 348, "Growth " + g.toFixed(1), salmon);
    answer = b ? "Tumor tissue" : "Normal-appearing tissue";
    caption =
      "Each ring samples a new distance. Immune activity peaks near the center. The rising growth signal appears only in the tumor example. Values use invented units.";
  }
  if (L === 3) {
    let hits = Math.round((a * b) / 100),
      fp = Math.round(((100 - a) * (100 - c)) / 100),
      miss = a - hits,
      tn = 100 - a - fp;
    str =
      label(29, 35, "100 regions · one dot each") +
      seq(100, (i) =>
        dot(
          39 + (i % 10) * 28,
          68 + Math.floor(i / 10) * 28,
          i < hits ? aqua : i < a ? gold : i < a + fp ? salmon : "#567389",
          10,
        ),
      ).join("") +
      [
        [hits, "Mature found", aqua],
        [miss, "Mature missed", gold],
        [fp, "False alarms", salmon],
        [tn, "Early correct", slate],
      ]
        .map(([n, s, col], i) =>
          label(348, 92 + i * 48, n + "   " + s, col, 20),
        )
        .join("") +
      label(348, 307, hits + tn + "% accuracy", ice, 24);
    answer = pct(hits, hits + fp) + " precision";
    caption =
      "Among regions called mature, " +
      hits +
      " were correct and " +
      fp +
      " were false alarms. This models just the first AI decision.";
  }
  if (L === 4) {
    let n = a + b + c;
    str =
      label(36, 42, "Same leading class?", ice, 20) +
      [6, 1, 0]
        .map(
          (z, i) =>
            label(38, 107 + i * 82, ["Early", "Primary", "Secondary"][i]) +
            line(162, 101 + i * 82, 162 + 19 * z, 101 + i * 82, "#607684", 13) +
            line(
              162,
              122 + i * 82,
              162 + 19 * values[4][i],
              122 + i * 82,
              [violet, aqua, gold][i],
              16,
            ) +
            label(174 + 19 * values[4][i], 128 + i * 82, values[4][i]),
        )
        .join("") +
      label(36, 337, "Gray · original (6, 1, 0)", slate) +
      label(324, 337, "Color · your sample");
    answer = b + c + " mature out of " + n;
    caption =
      "Original mature share 14.3%. Your share is " +
      pct(b + c, n) +
      ". The paper uses all three counts in PCA. Try the full calculation under Simulate.";
  }
  $("scene").innerHTML =
    '<svg viewBox="0 0 640 370" role="img" aria-label="' +
    answer +
    '">' +
    str +
    "</svg>";
  $("readout").textContent = answer;
  $("cap").textContent = caption;
}

function sourceCode() {
  return (
    cfg[L].map((r, i) => r[4] + " = " + values[L][i]).join("\n") +
    "\n\n" +
    pybody[L]
  );
}
function updateKnob(i, v) {
  values[L][i] = +v;
  $("n" + i).textContent = v;
  drafts[L] = null;
  showScene();
}
function visual(code) {
  $("head").innerHTML = "<h1>" + titles[L] + "</h1>";
  $("body").innerHTML =
    `<div class="stage"><div><div id=scene></div><div class=legend>${L < 2 ? '<b style="color:#53e4c3">● B cells</b>　<b style="color:#aba6ff">● T cells</b>　' : ""}Illustration · synthetic data</div><div id=readout aria-live=polite></div><div id=cap></div></div><article><small>${code ? "Python  ·  edit and run" : "Try it  ·  " + (L + 1) + " / 5"}</small><h3>${challenge[L]}</h3>${code ? '<textarea id=editor aria-label="Python code" spellcheck=false oninput="drafts[L]=this.value"></textarea><div class=row>' + btn("▶ Run Python", "runPy()", "go") + btn("Reset", "drafts[L]=null;visual(true)") + "</div><pre id=consoleout aria-live=polite>Change a number above and run.</pre>" : cfg[L].map(([name, min, max], i) => "<label><output id=n" + i + ">" + values[L][i] + "</output>" + name + "<input type=range min=" + min + " max=" + max + " value=" + values[L][i] + ' oninput="updateKnob(' + i + ',this.value)"></label>').join("") + btn("Edit in Python →", "openTab(L,5)", "go")}${code ? "<div class=muted>Use the original variable names and whole numbers. The picture follows your inputs. Your print statements appear above.</div>" : ""}</article></div>`;
  if (code) $("editor").value = drafts[L] ?? sourceCode();
  showScene();
  $("next").innerHTML =
    btn("View paper figure", "showFig(" + lessons[L][7][0][1] + ")") +
    btn("Take quiz", "openTab(L,2)") +
    btn(
      L === 4 ? "Readiness check" : "Next visual →",
      L === 4 ? "review()" : "openTab(L+1,4)",
      "go",
    );
}
function runPy() {
  let out = $("consoleout");
  out.textContent = "";
  try {
    Sk.configure({
      output: (s) => (out.textContent += s),
      execLimit: 1200,
      __future__: Sk.python3,
    });
    let mod = Sk.importMainWithBody("<stdin>", false, $("editor").value, false),
      v = cfg[L].map(([name, min, max, _, key]) => {
        let x = mod.$d[key]?.v;
        if (!Number.isInteger(x) || x < min || x > max)
          throw Error("Use " + key + " between " + min + " and " + max);
        return x;
      });
    values[L] = v;
    showScene();
  } catch (e) {
    out.textContent += "\n" + String(e);
  }
}
