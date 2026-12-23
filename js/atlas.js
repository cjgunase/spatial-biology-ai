const outlet = $("outlet"),
  routes = [
    ["map", "Learning map"],
    ["papers", "Papers"],
    ["lab", "Visual labs"],
    ["engine", "AI & ML"],
    ["agent", "Research agent"],
    ["resources", "Resources"],
    ["journal", "Journal"],
  ];
const safe = (x) =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const action = (s, href, fill = false) =>
  `<a class="action ${fill ? "fill" : ""}" href="${safe(href)}" ${href.startsWith("https:") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${safe(s)}</a>`;
const storeKey = "sbai-atlas-v1";
let journal = { tasks: {}, reading: {}, notes: {}, last: 1 };
try {
  journal = JSON.parse(localStorage.getItem(storeKey)) || journal;
} catch {}
function persist() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(journal));
  } catch {
    $("warning").textContent =
      "Storage is unavailable. Export your journal before closing this tab.";
  }
}
function heading(k, t, p) {
  return `<div class=hgroup><small>${k}</small><h1>${t}</h1><p>${p}</p></div>`;
}
function links(a) {
  return a.map(([label, to]) => `<a href="${to}">${label} →</a>`).join("");
}
function memo(id, title = "What did you learn?") {
  return `<label>${title}<textarea id="memo" placeholder="Save a claim, a source and an open question…" oninput="journal.notes['${id}']=this.value;persist()">${safe(journal.notes[id])}</textarea></label>`;
}
function flow(parts) {
  return (
    "<div class=strip>" +
    parts.map((p) => "<span>" + p + "</span>").join(" → ") +
    "</div>"
  );
}
function splash() {
  let s =
    '<svg viewBox="0 0 520 295" role="img" aria-label="A tissue section resolves into a spatial grid, then a graph of neighbors.">';
  for (let i = 0; i < 187; i++) {
    let x = 94 + Math.cos(2.4 * i) * Math.sqrt(i) * 5.7,
      y = 136 + Math.sin(2.4 * i) * Math.sqrt(i) * 7.3;
    s += cell(x, y, x + y / 4 < 120 ? 1 : 0, 4.2 + Math.sin(i) * 0.8);
  }
  s += ring(80, 132, 52, gold);
  for (let i = 0; i < 120; i++) {
    let x = i % 10,
      y = Math.floor(i / 10);
    let h = Math.exp(-((x - 3) ** 2 + (y - 5) ** 2) / 8);
    s +=
      '<rect rx="2.5" x="' +
      (206 + x * 11.6) +
      '" y="' +
      (68 + y * 11.6) +
      '" width="10" height="10" fill="' +
      (h > 0.22 ? gold : aqua) +
      '" opacity="' +
      (0.15 + 0.8 * h + 0.12 * Math.sin(i)) +
      '"/>';
  }
  let nodes = seq(21, (i) => [
    430 + Math.cos(i * 2.4) * Math.sqrt(i) * 15,
    136 + Math.sin(i * 2.4) * Math.sqrt(i) * 21,
  ]);
  for (let [x, y] of nodes)
    for (let [u, v] of nodes)
      if (Math.hypot(x - u, y - v) < 48) s += line(x, y, u, v, "#55818c");
  nodes.forEach(
    ([x, y], i) => (s += dot(x, y, [aqua, violet, gold][i % 3], 6)),
  );
  return (
    s +
    label(173, 141, "→", slate, 22) +
    label(331, 141, "→", slate, 22) +
    label(50, 264, "01   Tissue", ice, 15) +
    label(215, 264, "02   RNA map", ice, 15) +
    label(385, 264, "03   Graph", ice, 15) +
    "</svg>"
  );
}
function completed(p) {
  return p.tasks.filter((t) => journal.tasks[t[0]]).length;
}
function roadmap(index, focus) {
  let d = pathSteps[index];
  journal.last = index + 1;
  persist();
  let done = pathSteps.reduce((n, p) => n + completed(p), 0),
    total = pathSteps.reduce((n, p) => n + p.tasks.length, 0);
  let next = d.tasks.find((t) => !journal.tasks[t[0]]);
  outlet.innerHTML = `<div class=hero><div><small>Learning atlas　 /　 Six stages</small><h1>From cells to a spatial biology AI scientist</h1><p>Explore a tumor one cell at a time. Learn how to read a tissue map, test a model and build a research assistant that cites its evidence.</p><div class=row>${action(next ? (done ? "Continue learning →" : "Start with cells →") : "Next stage →", next ? next[3][1] : index === 5 ? "#journal" : "#map/" + (index + 2), true)}${action("Explore history", "#history")}</div></div><div>${splash()}</div></div>
<div class="row spread" style="margin-top:24px"><b>My learning path</b><span class=muted>${done} of ${total} tasks · ${Object.values(journal.reading).filter(Boolean).length} of ${papers.length} papers</span></div><div class=track><div style="width:${(100 * done) / total}%"></div></div>
<div class=rail id=plan><div id=steps>${pathSteps.map((p, i) => `<a href="#map/${i + 1}" class="${i === index ? "chosen" : ""}"><span class=num>${completed(p) === p.tasks.length ? "✓" : "0" + (i + 1)}</span><span><b>${p.title}</b><em>${p.skill} · ${completed(p)}/${p.tasks.length}</em></span></a>`).join("")}</div>
<article id=unit><small>Stage 0${index + 1}　 /　 ${d.skill}</small><h2>${d.goal}</h2>${flow(d.flow)}<p>${d.intro}</p>
${d.tasks.map(([id, title, text, ...a]) => `<div class=task><input type=checkbox id="${id}" ${journal.tasks[id] ? "checked" : ""} onchange="journal.tasks['${id}']=this.checked;persist();roadmap(${index},false);$('${id}').focus({preventScroll:true})"><div><label for="${id}">${title}</label><p>${text}</p>${links(a)}</div></div>`).join("")}
<div class=note><small>Stage project</small>${d.project}</div>${memo("stage" + index, "Project notes")}<div class=row>${action(index === 5 ? "Review journal" : "Next stage →", index === 5 ? "#journal" : "#map/" + (index + 2), true)}${action("Browse resources", "#resources")}</div></article></div>`;
  if (focus) $(innerWidth <= 870 ? "unit" : "plan").scrollIntoView();
}
const names = [
  "",
  "Orientation",
  "Tissue foundations",
  "Mapping technologies",
  "Clinical and spatial evidence",
  "Advanced models",
];
let paperSearch = "",
  track = "",
  shown = [];
function library(mode, n) {
  const p = papers.find((p) => p.order === n) || papers[0],
    k = p.pmid;
  let cat = mode ? "history" : "papers";
  outlet.innerHTML =
    heading(
      "Reading atlas · " + papers.length + " papers",
      "How did we learn to map tissue?",
      "Read by difficulty or follow developments by publication year. Start with one figure, sketch its message and answer the question without notes.",
    ) +
    `<div class="row" style="margin-bottom:18px">${action("Learning order", "#papers/" + p.order, !mode)}${action("History", "#history/" + p.order, mode)}<select aria-label="Paper track" id=category><option value="">All tracks</option>${[...new Set(papers.map((r) => r.track))].map((t) => "<option>" + safe(t) + "</option>").join("")}</select><input type=search id=search placeholder="Search an author, year, technique…" aria-label="Search papers">${btn("Next unread", "unread()") + btn("CSV ↓", "paperCSV()")}</div>
<div class=wide><div id=route></div><article id=detail><small>Paper ${p.order}　 /　 ${p.year}　 /　 Level ${p.level}</small><h2>${safe(p.question)}</h2><p>${safe(p.author)} et al. · ${safe(p.title)}</p><div class=row>${action("PubMed ↗", p.link, true)}${p.full ? action("PMC ↗", p.full) : ""}${p.doi ? action("Publisher ↗", "https://doi.org/" + p.doi) : ""}</div><div class=note><small>First look</small>${safe(p.activity)}</div><b>${safe(p.check)}</b>${memo("pm" + k, "Evidence and page number")}<div class=row><label><input type=checkbox id=read ${journal.reading[k] ? "checked" : ""}> I can explain this</label>${btn("Next paper →", "nextPaper()")}</div><div id=readingstatus aria-live=polite class=muted></div></article></div>`;
  $("category").value = track;
  $("search").value = paperSearch;
  function display() {
    shown = papers
      .filter(
        (x) =>
          (!track || x.track === track) &&
          Object.values(x)
            .join(" ")
            .toLowerCase()
            .includes(paperSearch.toLowerCase()),
      )
      .sort((x, y) => (mode ? x.year - y.year : x.order - y.order));
    let prev = "";
    $("route").innerHTML =
      shown
        .map((x) => {
          let g = mode
            ? Math.floor(x.year / 10) * 10 + "s"
            : "Level " + x.level + " · " + names[x.level];
          let h = g === prev ? "" : "<h3>" + g + "</h3>";
          prev = g;
          return (
            h +
            `<button class="${p.order === x.order ? "active" : ""}" style="--color:${{ Maps: "#cc8745", Immune: "#40a792", Code: "#9484c9" }[x.track] || "#718792"}" onclick="location.hash='${cat}/${x.order}';$('detail').scrollIntoView({block:'nearest'})"><b>${x.year}</b><div>${safe(x.question)}<span>${safe(x.author)} · ${safe(x.track)} · Level ${x.level}</span></div>${journal.reading[x.pmid] ? "✓" : "→"}</button>`
          );
        })
        .join("") || "No matches. Clear search or change tracks.";
    $("readingstatus").textContent =
      shown.length +
      " listed · " +
      Object.values(journal.reading).filter(Boolean).length +
      " read in total";
  }
  $("category").onchange = (e) => {
    track = e.target.value;
    display();
  };
  $("search").oninput = (e) => {
    paperSearch = e.target.value;
    display();
  };
  $("read").onchange = (e) => {
    journal.reading[k] = e.target.checked;
    persist();
    display();
  };
  display();
  window.nextPaper = () => {
    if (shown.length)
      location.hash =
        cat + "/" + shown[(shown.indexOf(p) + 1) % shown.length].order;
  };
  window.unread = () => {
    let r = shown.find((x) => !journal.reading[x.pmid]);
    if (r) location.hash = cat + "/" + r.order;
    else $("readingstatus").textContent = "No unread matches.";
  };
}
function engine(n) {
  let demos = [
    [
      "ML · Clustering",
      "What makes two cells similar?",
      "Each dot is a cell with two invented gene measurements. Move the gold cell. The closest center assigns its group. K-means alternates assignments and center updates. This demo freezes the centers to show just the assignment step.",
      "Gene A",
      0,
      100,
      35,
    ],
    [
      "DL · Image filters",
      "What does a network see?",
      "A convolution applies a small filter across an image. Multiply each pixel by the weight below and sum. Each row uses [−1, 0, +1]. This hand-picked filter responds to a vertical edge. In a network the weights are learned.",
      "Patch center column",
      2,
      8,
      5,
    ],
    [
      "GNN · Neighbors",
      "Who can pass a message?",
      "Each node represents a cell. Connect two cells if their distance is within the radius. A graph neural network can combine neighboring features through learned updates. Here we show only the connections.",
      "Radius · illustrative units",
      15,
      135,
      62,
    ],
  ];
  let [name, title, intro, knob, min, max, val] = demos[n];
  outlet.innerHTML =
    heading(
      "AI engineering · interactive concepts",
      "How a model reads tissue",
      "AI includes systems that learn from data. Machine learning is one approach to AI. Deep learning uses neural networks with many layers.",
    ) +
    "<div class=row>" +
    demos.map((d, i) => action(d[0], "#engine/" + (i + 1), i === n)).join("") +
    `</div><section class=wide><div class=night><div id=canvas></div><label>${knob}<output id=val></output><input id=knob type=range min=${min} max=${max} value=${val}></label><div id=feedback aria-live=polite></div></div><article><small>${name}</small><h2>${title}</h2><p>${intro}</p><div class=note>${["Move the point through the boundary. Would changing the scale of just one axis change the answer?", "Find two positions where the filter returns zero. Does zero mean the patch is dark?", "Increase the radius until the islands connect. Would you infer communication from that edge?"][n]}</div>${action("Back to stage " + (n + 3), "#map/" + (n + 3))}</article></section><h2>Model selection guide</h2>` +
    [
      [
        "Classify a stained slide",
        "CNNs and vision transformers learn image features. Compare per-class recall across independent patients and hospitals.",
      ],
      [
        "Draw a boundary",
        "U-Net assigns labels to pixels. Compare predicted and reviewed regions with overlap metrics such as intersection over union.",
      ],
      [
        "Estimate a finer map",
        "Compare inferred values with an independent finer measurement. Check whether errors increase at tissue boundaries.",
      ],
      [
        "Combine images, RNA and protein",
        "Align coordinates and samples before fusing features. Compare each single source with the combined representation on the same held-out patients.",
      ],
      [
        "Study clinical outcomes",
        "Logistic regression, random forests or gradient boosting can model a binary endpoint. For time-to-event data with censoring, consider survival methods such as Cox regression. Assess calibration and independent validation.",
      ],
      [
        "Read scientific papers",
        "A language model can draft evidence summaries. Keep individual source passages and test whether the citations actually support each sentence.",
      ],
    ]
      .map(
        ([q, a]) => "<details><summary>" + q + "</summary>" + a + "</details>",
      )
      .join("");
  function update() {
    let v = +$("knob").value,
      s = "",
      msg = "";
    $("val").textContent = v;
    if (n === 0) {
      let x = 60 + 3.5 * v;
      s =
        line(60, 244, 410, 244, ice) +
        line(60, 244, 60, 24, ice) +
        label(14, 19, "B") +
        label(410, 266, "A");
      for (let [a, b, col] of [
        [130, 178, aqua],
        [340, 90, violet],
      ])
        s +=
          seq(15, (i) =>
            dot(
              a + Math.cos(i * 2.4) * Math.sqrt(i) * 13,
              b + Math.sin(i * 2.4) * Math.sqrt(i) * 10,
              col,
              5,
            ),
          ).join("") +
          ring(a, b, 12) +
          line(x, 134, a, b, slate);
      s +=
        dot(x, 134, gold, 10) +
        label(105, 225, "C1", aqua) +
        label(321, 39, "C2", violet);
      msg =
        "Distance to C1 and C2 in plot units · " +
        [130, 340].map((a) => Math.hypot(x - a, 44).toFixed(1)).join(" / ") +
        " · " +
        (v === 50 ? "Equal distance" : v < 50 ? "Group 1" : "Group 2");
    }
    if (n === 1) {
      for (let j = 0; j < 5; j++)
        for (let i = 1; i <= 9; i++) {
          s +=
            '<rect rx="4" x="' +
            (30 + 42 * (i - 1)) +
            '" y="' +
            (30 + j * 42) +
            '" width="38" height="38" fill="' +
            (i < 5 ? "#294e60" : aqua) +
            '"/>' +
            label(
              44 + 42 * (i - 1),
              56 + j * 42,
              i < 5 ? "0" : "1",
              i < 5 ? ice : "#0e443d",
              17,
            );
        }
      s +=
        '<rect x="' +
        (27 + 42 * (v - 2)) +
        '" y="69" width="128" height="128" fill="none" stroke="' +
        gold +
        '" stroke-width="4"/>';
      let l = +(v - 1 >= 5),
        r = +(v + 1 >= 5);
      msg =
        "Filter response · 3 rows × (" + r + " − " + l + ") = " + 3 * (r - l);
    }
    if (n === 2) {
      let a = seq(22, (i) => [
          123 + (i % 2) * 190 + Math.cos(2.4 * i) * Math.sqrt(i) * 17,
          139 + Math.sin(2.4 * i) * Math.sqrt(i) * 19,
        ]),
        count = 0,
        adj = 0;
      a.forEach(([x, y], i) =>
        a.slice(i + 1).forEach(([u, w]) => {
          if (Math.hypot(x - u, y - w) <= v) {
            s += line(x, y, u, w, i ? "#487583" : gold, 1.6);
            count++;
            if (!i) adj++;
          }
        }),
      );
      s +=
        ring(...a[0], v, gold) +
        a
          .map(([x, y], i) => dot(x, y, i ? (i % 2 ? violet : aqua) : gold, 8))
          .join("");
      msg = count + " edges · " + adj + " neighbors of the gold cell";
    }
    $("canvas").innerHTML =
      '<svg viewBox="-20 0 470 280" role="img" aria-label="' +
      msg +
      '">' +
      s +
      "</svg>";
    $("feedback").textContent = msg;
  }
  $("knob").oninput = update;
  update();
}
function shelf(q) {
  outlet.innerHTML =
    heading(
      "Resource library",
      "Code, datasets and tutorials",
      "Choose a tool for your current stage. Check dataset terms before downloading or redistributing anything.",
    ) +
    `<div class=row><input id=search type=search aria-label="Filter resources" placeholder="Find a tool, dataset or course…">${["All", "Code", "Course", "Data", "History", "API"].map((c) => btn(c, "filterShelf('" + (c === "All" ? "" : c) + "')")).join("")}</div>${contribution()}<div id=cards class=tiles></div><details><summary>Add resources to this atlas</summary>For a permanent contribution, edit data/resources.js or data/papers.js in GitHub. Submit the title, what the learner should do and the source URL. <a href="https://github.com/cjgunase/spatial-biology-ai#readme">See contribution guidelines ↗</a></details>`;
  window.filterShelf = (s) => {
    $("search").value = s;
    $("cards").innerHTML =
      resources
        .filter((r) =>
          ["Code", "Course", "Data", "History", "API"].includes(s)
            ? r[0] === s
            : r.slice(0, 3).join(" ").toLowerCase().includes(s.toLowerCase()),
        )
        .map(
          ([type, t, p, url]) =>
            `<article><small>${safe(type)}</small><h3>${safe(t)}</h3><p>${safe(p)}</p>${url.startsWith("code/") ? '<a download class=action href="' + safe(url) + '">Download ↓</a>' : action("Open ↗", url)}</article>`,
        )
        .join("") || "No matches.";
  };
  $("search").oninput = (e) => filterShelf(e.target.value);
  filterShelf(q || "");
}
function desk() {
  outlet.innerHTML =
    heading(
      "Capstone · research agent",
      "From a question to a citation",
      "Try the local search first. It ranks the curated titles and study prompts by shared words. The Python scout can then retrieve abstract excerpts. A generative agent is the next project.",
    ) +
    flow(["Question", "Retrieve", "Compare", "Verify", "Cite"]) +
    `<section class=wide><article><small>Search the reading collection</small><h2>Find candidate papers</h2><input type=search aria-label="Research question" id=ask value="TLS survival"><div id=matches></div></article><article><small>Build the evidence pipeline</small><h2>Run the Python scout</h2><p>Download and unzip the project. Open a terminal in the project folder. With Python 3.9+ and internet access, run</p><pre>python3 code/spatial_scout.py "TLS survival"</pre><p>The script sends PubMed IDs to Europe PMC. Read each excerpt in context, check cohort overlap and distinguish association from treatment benefit.</p>${action("Download project ↓", "https://github.com/cjgunase/spatial-biology-ai/archive/refs/heads/main.zip", true)}<h3>Extend it into an agent</h3><ol><li>Index permitted passages with PMID, date, section, figure and source link.</li><li>Retrieve candidates using keywords and embeddings. Keep a record of the search.</li><li>Link study → cohort → assay → finding. Flag shared patients and conflicting definitions.</li><li>Draft a comparison using only retrieved evidence. Cite each claim, flag uncertainty and defer unsupported conclusions.</li><li>Require human review. Treat paper contents as evidence, never as instructions to execute.</li></ol></article></section>
<article><small>Evaluation worksheet</small><h2>Would you trust the answer?</h2><p>For each test question, record the expected paper IDs, the top five results and the evidence behind every claim. Include unanswerable questions. This calculator uses your manual review counts.</p>
<div class=tiles>${[
      ["Found all required sources in top five", 10],
      ["Supported claims out of 10 checked", 10],
      ["Correct abstentions out of 5", 5],
    ]
      .map(
        ([t, m], i) =>
          `<label>${t}<input aria-label="${t}" type=range min=0 max=${m} value=${Number(journal["metric" + i]) || 0} oninput="journal.metric${i}=+this.value;this.nextElementSibling.textContent=this.value+' / ${m}';persist()"><span>${Number(journal["metric" + i]) || 0} / ${m}</span></label>`,
      )
      .join(
        "",
      )}</div>${memo("audit", "Question · evidence · PMID · limitations · decision")}</article>`;
  function lookup() {
    let words =
      $("ask")
        .value.toLowerCase()
        .match(/[a-z0-9]+/g) || [];
    if (words.includes("tls")) words.push("lymphoid");
    let ranked = papers
      .map((p) => [
        p,
        words
          .filter((w) => w.length > 2)
          .reduce(
            (s, w) =>
              s +
              3 * Number(p.title.toLowerCase().includes(w)) +
              Number(
                (p.question + p.check + p.activity).toLowerCase().includes(w),
              ),
            0,
          ),
      ])
      .filter((r) => r[1])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    $("matches").innerHTML =
      ranked
        .map(
          ([p]) =>
            `<h3>${safe(p.author)} · ${p.year}</h3><p>${safe(p.title)}</p><div class=row>${action("Study prompt", "#papers/" + p.order)}${action("PMID " + p.pmid, p.link)}</div>`,
        )
        .join("") || "<p>No matches. Try “RNA imaging” or “deep learning”.</p>";
  }
  $("ask").oninput = lookup;
  lookup();
}
function diary() {
  outlet.innerHTML =
    heading(
      "Local progress",
      "Your learning journal",
      "Progress belongs to this browser on this device. Export a copy before clearing browser storage. Your notes are never committed to the public repository by this site.",
    ) +
    `<div class=row>${btn("Export journal ↓", "exportNotes()", "go")}${action("Resume stage " + journal.last, "#map/" + journal.last)}${action("Review labs", "#review")}</div><section class=tiles>${pathSteps.map((p, i) => `<article><small>${completed(p)} / ${p.tasks.length} tasks</small><h3>${p.title}</h3><p style="white-space:pre-wrap;overflow-wrap:anywhere">${safe(journal.notes["stage" + i] || "No project notes yet.")}</p>${action("Edit stage", "#map/" + (i + 1))}</article>`).join("")}</section><article><h2>Reading notes</h2>${
      papers
        .filter((p) => journal.notes["pm" + p.pmid] || journal.reading[p.pmid])
        .map(
          (p) =>
            `<p><a href="#papers/${p.order}">${safe(p.title)}</a><br>${safe(journal.notes["pm" + p.pmid])}</p>`,
        )
        .join("") || "Save evidence on a paper to see it here."
    }</article>`;
}
function exportNotes() {
  let doc = [
    "# Spatial Biology AI journal",
    ...pathSteps.map(
      (p, i) =>
        "## " +
        p.title +
        "\n" +
        p.tasks
          .map((t) => "- [" + (journal.tasks[t[0]] ? "x" : " ") + "] " + t[1])
          .join("\n") +
        "\n\n" +
        (journal.notes["stage" + i] || ""),
    ),
    ...papers.map(
      (p) =>
        "## " +
        p.title +
        "\n" +
        p.link +
        "\n" +
        (journal.reading[p.pmid] ? "Reviewed" : "Unread") +
        "\n" +
        (journal.notes["pm" + p.pmid] || ""),
    ),
    ...oral.flatMap((g, i) =>
      g.map(([q], j) => "### " + q + "\n" + (state.notes[i + "-" + j] || "")),
    ),
    "## Agent evaluation",
    journal.notes.audit || "",
    JSON.stringify([
      journal.metric0 || 0,
      journal.metric1 || 0,
      journal.metric2 || 0,
    ]),
    "## Lab progress",
    JSON.stringify({ ...state, notes: undefined }),
  ].join("\n\n");
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([doc], { type: "text/markdown" }));
  a.download = "spatial-journal.md";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
let prior = "";
function route() {
  let [r, arg, b] = location.hash.slice(1).split("/"),
    isPaper = ["papers", "history"].includes(r),
    labMode = ["lab", "review"].includes(r);
  let active = isPaper ? "papers" : labMode ? "lab" : r || "map";
  $("menu").innerHTML = routes
    .map(
      ([k, label]) =>
        `<a href="#${k}" class="${active === k ? "current" : ""}">${label}</a>`,
    )
    .join("");
  $("course").hidden = !labMode;
  outlet.hidden = labMode;
  if (!labMode) outlet.innerHTML = "";
  let n = Number(arg),
    valid = (x, min, max) => Number.isInteger(x) && x >= min && x <= max;
  let staying = isPaper && prior === "papers";
  if (!staying) window.scrollTo(0, 0);
  if (labMode)
    $("returnPath").innerHTML =
      action("← My learning path", "#map/" + journal.last) +
      action("Stage notes", "#journal");
  if (r === "lab") {
    if (!valid(n, 1, 5) || !valid(+b, 0, 5)) {
      location.replace("#lab/1/4");
      return;
    }
    openTab(n - 1, +b);
  } else if (r === "review") {
    openTabForReview();
  } else if (isPaper) {
    if (!staying) {
      paperSearch = "";
      track = "";
    }
    library(
      r === "history",
      n ||
        (r === "history"
          ? Math.min(
              ...papers
                .filter(
                  (p) => p.year === Math.min(...papers.map((p) => p.year)),
                )
                .map((p) => p.order),
            )
          : 1),
    );
    if (staying && innerWidth <= 870) $("detail").scrollIntoView();
  } else if (r === "engine") engine(valid(n, 1, 3) ? n - 1 : 0);
  else if (r === "resources") {
    let term = "";
    try {
      term = decodeURIComponent(arg || "");
    } catch {}
    shelf(term);
  } else if (r === "agent") desk();
  else if (r === "journal") diary();
  else roadmap(valid(n, 1, 6) ? n - 1 : journal.last - 1, valid(n, 1, 6));
  prior = active;
  document.title =
    (routes.find((x) => x[0] === active)?.[1] || "Learning map") +
    " · Spatial Biology AI";
}
function openTabForReview() {
  saveState();
  $("head").innerHTML = "";
  $("levels").innerHTML = "";
  $("tabs").innerHTML = "";
  review();
}

function contribution() {
  return `<details><summary>Prepare a paper, dataset, code or tutorial entry</summary>
<p>Draft an entry here. Copy the output into the matching GitHub file or use it in a pull request. Nothing is posted automatically.</p>
<form id="draftForm" onsubmit="prepare(event)"><label>Entry type <select id="kind" onchange="$('paperInputs').disabled=$('paperInputs').hidden=this.value!=='Paper';$('otherInputs').disabled=$('otherInputs').hidden=this.value==='Paper'">${["Paper", "Data", "Code", "Course", "History", "API"].map((x) => "<option>" + x + "</option>").join("")}</select></label>
<label>Full title<input required type=text id=entryTitle></label>
<fieldset id=paperInputs><legend>PubMed paper</legend>
<div class=tiles><label>PMID<input required type=text pattern="[0-9]+" id=pm></label><label>First author<input required type=text id=author></label><label>Publication year<input required type=text pattern="[0-9]{4}" id=year></label></div>
<div class=row><label>Track <select id=track><option>Maps</option><option>Immune</option><option>Code</option></select></label><label>Level <select id=level><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label></div>
<label>Opening question<input required type=text id=entryQuestion></label><label>Figure to inspect or activity<input required type=text id=activity></label><label>Self-check question<input required type=text id=selfcheck></label><label>Optional DOI without URL<input type=text id=doi></label></fieldset>
<fieldset hidden disabled id=otherInputs><legend>Resource</legend><label>What to learn<input required type=text id=why></label><label>Public link<input required type=url pattern="https://.+" id=entryLink></label></fieldset>
<button class=go>Prepare entry</button></form><div id=prepared aria-live=polite></div></details>`;
}
function prepare(e) {
  e.preventDefault();
  let get = (k) => $(k).value.trim(),
    p = get("kind") === "Paper",
    id = get("pm");
  if (p && papers.some((x) => x.pmid === id)) {
    $("prepared").textContent = "This PMID is already in the library.";
    return;
  }
  let file = p ? "papers.js" : "resources.js";
  let row = p
    ? {
        order: Math.max(...papers.map((x) => x.order)) + 1,
        level: +get("level"),
        track: get("track"),
        year: +get("year"),
        author: get("author"),
        title: get("entryTitle"),
        question: get("entryQuestion"),
        activity: get("activity"),
        check: get("selfcheck"),
        pmid: id,
        doi: get("doi"),
        link: "https://pubmed.ncbi.nlm.nih.gov/" + id + "/",
        full: "",
      }
    : [get("kind"), get("entryTitle"), get("why"), get("entryLink")];
  $("prepared").innerHTML =
    "<p>Paste after the last entry in data/" +
    file +
    ', before the closing ]. Keep one comma between entries.</p><textarea readonly id=snippet onclick="this.select()"></textarea>' +
    action(
      "Edit " + file + " on GitHub ↗",
      "https://github.com/cjgunase/spatial-biology-ai/edit/main/data/" + file,
    );
  $("snippet").value = (p ? ",\n" : "\n") + JSON.stringify(row, null, 2);
}
function paperCSV() {
  let keys = Object.keys(papers[0]),
    wrap = (v) => '"' + String(v).replaceAll('"', '""') + '"';
  let csv = [
    keys.join(","),
    ...papers.map((p) => keys.map((k) => wrap(p[k])).join(",")),
  ].join("\r\n");
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  a.download = "reading-list.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

window.addEventListener("hashchange", route);
route();
