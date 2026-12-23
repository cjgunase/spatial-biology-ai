const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  vm = require("node:vm");
for (const file of ["js/atlas.js", "js/lab.js"])
  new vm.Script(fs.readFileSync(file, "utf8"));
const read = (file, name) =>
  vm.runInNewContext(
    fs.readFileSync("data/" + file + ".js", "utf8") + "\n" + name,
    {},
    { timeout: 1000 },
  );
const papers = read("papers", "papers"),
  resources = read("resources", "resources"),
  steps = read("path", "pathSteps");
JSON.parse(
  fs
    .readFileSync("data/papers.js", "utf8")
    .split(/^[^=]*=/)[1]
    .trim()
    .replace(/;$/, ""),
);
for (const field of ["order", "pmid"])
  assert.equal(new Set(papers.map((x) => x[field])).size, papers.length);
for (const p of papers) {
  assert.ok(
    /^[0-9]+$/.test(p.pmid) &&
      p.link === "https://pubmed.ncbi.nlm.nih.gov/" + p.pmid + "/",
  );
  assert.ok(
    Number.isInteger(p.level) &&
      p.level >= 1 &&
      p.level <= 5 &&
      p.title &&
      p.year &&
      p.question &&
      p.check &&
      p.activity,
  );
  assert.ok(!p.full || p.full.startsWith("https://pmc.ncbi.nlm.nih.gov/"));
}
for (const [type, title, desc, link] of resources)
  assert.ok(
    type &&
      title &&
      desc &&
      (link.startsWith("https://") || fs.existsSync(link)),
    link,
  );
let ids = new Set();
for (const stage of steps)
  for (const [id, title, description, ...links] of stage.tasks) {
    assert.ok(!ids.has(id) && title && description && links.length, id);
    ids.add(id);
    for (const [, link] of links) {
      const [kind, value] = link.split("/");
      if (["#papers", "#history"].includes(kind))
        assert.ok(
          papers.some((x) => x.order === Number(value)),
          link,
        );
      if (kind === "#resources" && value)
        assert.ok(
          resources.some((x) =>
            x.slice(0, 3).join(" ").toLowerCase().includes(value.toLowerCase()),
          ),
          link,
        );
    }
  }
console.log(
  papers.length,
  "papers,",
  resources.length,
  "resources,",
  ids.size,
  "tasks checked",
);
