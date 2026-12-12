"use strict";

const $ = id => document.getElementById(id);
const people = new Map(window.FAMILY_ARCHIVE.people.map(person => [person.id, person]));
const records = new Map(window.FAMILY_ARCHIVE.sources.map(record => [record.id, record]));
const normalize = text => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
const personUrl = id => "#person/" + encodeURIComponent(id);
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const icon = name => '<svg aria-hidden="true"><use href="#i-' + name + '"/></svg>';
const view = $("viewport");
const levels = $("levels");
const panel = $("panel");
const selection = ArchiveD3.select(view);
const width = 258, gap = 32, rowGap = 51;
const byPerson = new Map(), catalog = [], expanded = new Set();

function indexBranch(id, parent, side, position) {
  const person = people.get(id);
  const key = parent ? parent.key + "/" + position : id;
  const node = { person, parent, side, position, key, depth: parent ? parent.depth + 1 : 0 };
  catalog.push(node);
  if (person && !byPerson.has(id)) byPerson.set(id, node);
  node.parents = (person?.parents || []).map((ancestor, i) =>
    indexBranch(ancestor, node, parent ? side : ["paternal", "maternal"][i], i));
  return node;
}

const root = indexBranch("natasha", null, "root", 0);
$("total").textContent = byPerson.size - 1;
const generationCount = 1 + Math.max(...catalog.map(n => n.depth));
$("depth").textContent = generationCount;
const generationOptions = Array.from({ length: generationCount }, (_, index) => {
  const count = index + 1;
  return '<option value="' + count + '">' + count + (count === 1 ? ' generation' : ' generations') + '</option>';
});
levels.innerHTML = '<option value="custom" hidden>Custom view</option>' + generationOptions.join("") +
  '<option value="all">All generations</option>';

function relation(node) {
  if (!node.person) return "Unknown ancestor";
  if (!node.parent) return "Starting person";
  if (node.depth === 1) return node.position === 0 ? "Father" : "Mother";
  if (node.depth === 2) return node.position === 0 ? "Grandfather" : "Grandmother";
  if (node.depth === 3) return "Great-grandparent";
  return (node.depth - 2) + "× great-grandparent";
}

let shown = [], rows = [], bounds, miniView, selectedKey;
let camera = ArchiveD3.zoomIdentity;

function factRow(symbol, label, value) {
  if (!value) return "";
  const treeValue = value.replace(/\s*\((?:now|today|present-day)\b[^)]*\)/gi, "");
  return '<div class="fact">' + icon(symbol) + '<span><span class="fact-label">' +
    escapeHtml(label) + ' </span>' + escapeHtml(treeValue) + '</span></div>';
}

function card(node) {
  const p = node.person;
  const article = document.createElement("article");
  article.className = "person " + node.side;
  article.classList.toggle("selected", selectedKey === node.key);
  article.classList.toggle("status", !p);
  article.dataset.key = node.key;
  article.dataset.level = node.depth;
  const opener = document.createElement(p ? "a" : "div");
  opener.className = "card-open";
  const name = p?.name || "Unknown";
  if (p) {
    article.dataset.id = p.id;
    opener.href = personUrl(p.id);
    opener.draggable = false;
    opener.setAttribute("aria-label", "Details for " + name);
  }
  const vital = [
    p?.birth ? ["b.", "Born", p.birth] : ["bap.", "Baptized", p?.baptism?.split(" · ")[0]],
    p?.death ? ["d.", "Died", p.death] : ["bur.", "Buried", p?.burial?.split(" · ")[0]]
  ]
    .filter(([, , value]) => value)
    .map(([abbr, full, value]) => '<span><abbr title="' + full + '">' + abbr + '</abbr> ' + escapeHtml(value) + '</span>');
  const facts = (vital.length ? '<div class="vit">' + vital.join("") + '</div>' : "") +
    factRow("pin", p?.placeLabel, p?.place) + factRow("pin", "Place of death", p?.deathPlace) +
    factRow("rings", "Married", p?.marriage) +
    factRow("rings", "Marriage license", p?.license) + factRow("travel", "Migration", p?.migration) +
    factRow("book", "", p?.detail);
  opener.innerHTML = '<span class="type"><i></i>' + relation(node) + '</span><h2>' +
    escapeHtml(name) + '</h2><div class="facts">' + facts + '</div>';
  article.append(opener);
  const port = document.createElement("span");
  port.className = "incoming";
  article.append(port);
  if (node.parents.length) {
    const open = expanded.has(node.key);
    const toggle = document.createElement("button");
    toggle.className = "toggler";
    toggle.innerHTML = icon(open ? "minus" : "plus");
    toggle.title = (open ? "Collapse" : "Expand") + " ancestors of " + name;
    toggle.setAttribute("aria-label", toggle.title);
    toggle.setAttribute("aria-expanded", open);
    toggle.onclick = () => toggleBranch(node);
    article.append(toggle);
  }
  return article;
}

function svgElement(tag, attrs) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  return el;
}

function drawTree() {
  shown = [];
  rows = [];
  function collect(node) {
    shown.push(node);
    node.visibleParents = expanded.has(node.key) ? node.parents : [];
    node.visibleParents.forEach(collect);
    node.span = node.visibleParents.length
      ? node.visibleParents.reduce((sum, p) => sum + p.span, 0) + gap * (node.visibleParents.length - 1)
      : width;
  }
  collect(root);
  $("cards").replaceChildren(...shown.map(node => {
    node.el = card(node);
    return node.el;
  }));
  const heights = [];
  for (const node of shown) heights[node.depth] = Math.max(heights[node.depth] || 0, node.el.offsetHeight);
  let top = 0;
  for (const height of heights) {
    rows.push({ top, height, left: Infinity });
    top += height + rowGap;
  }
  function place(node, left) {
    const row = rows[node.depth];
    node.x = left + (node.span - width) / 2;
    node.y = row.top;
    node.h = row.height;
    row.left = Math.min(row.left, node.x);
    node.el.style.height = node.h + "px";
    node.el.style.transform = "translate(" + node.x + "px," + node.y + "px)";
    for (const parent of node.visibleParents) {
      place(parent, left);
      left += parent.span + gap;
    }
  }
  place(root, 0);
  bounds = { w: root.span, h: top - rowGap };
  const edges = $("edges");
  for (const el of [$("world"), edges]) {
    el.style.width = bounds.w + "px";
    el.style.height = bounds.h + "px";
  }
  edges.setAttribute("viewBox", "0 0 " + bounds.w + " " + bounds.h);
  edges.replaceChildren();
  for (const n of shown.slice(1)) {
    const child = n.parent;
    const x1 = child.x + width / 2, x2 = n.x + width / 2;
    const y1 = child.y + child.h, rail = y1 + rowGap / 2;
    const radius = Math.min(7, Math.abs(x2 - x1) / 2), turn = Math.sign(x2 - x1) * radius;
    const d = ["M", x1, y1, "V", rail - radius, "Q", x1, rail, x1 + turn, rail,
      "H", x2 - turn, "Q", x2, rail, x2, rail + radius, "V", n.y].join(" ");
    edges.append(svgElement("path", { d, stroke: n.side === "maternal" ? "#c7a174" : "#83b9a4" }));
  }
  const count = new Set(shown.filter(n => n.person).map(n => n.person.id)).size;
  $("visible").textContent = count + (count === 1 ? " person" : " people") + " in view";
  drawCamera();
}

const zoom = ArchiveD3.zoom().scaleExtent([0.018, 2.5])
  .extent(() => [[0, 0], [view.clientWidth, view.clientHeight]])
  .filter(e => !e.target.closest(".tools,.toggler") && (e.type === "wheel" || (!e.button && !e.ctrlKey)))
  .clickDistance(5).on("zoom", event => {
    camera = event.transform;
    drawCamera();
  });
selection.call(zoom).on("dblclick.zoom", null);
function setCamera(x, y, scale) {
  selection.call(zoom.transform, ArchiveD3.zoomIdentity.translate(x, y).scale(scale));
}
function drawCamera() {
  if (!bounds || !view.clientWidth) return;
  const { x, y, k } = camera;
  $("world").style.transform = "translate(" + x + "px," + y + "px) scale(" + k + ")";
  $("percent").textContent = Math.round(k * 100) + "%";
  $("zoomout").disabled = k <= 0.0181;
  $("zoomin").disabled = k >= 2.499;
  const ruler = $("ruler");
  ruler.replaceChildren();
  if (k >= 0.32 && view.clientWidth >= 670) {
    rows.forEach((row, index) => {
      const top = y + row.top * k;
      if (top < -10 || top > view.clientHeight - 35 || x + row.left * k < 60) return;
      const tick = document.createElement("span");
      tick.title = "Generation " + (index + 1);
      tick.style.top = top + 3 + "px";
      tick.innerHTML = "<em>G" + String(index + 1).padStart(2, "0") + "</em>";
      ruler.append(tick);
    });
  }
  drawMap();
}
function drawMap() {
  const { x, y, k } = camera;
  const visible = { x: -x / k, y: -y / k, w: view.clientWidth / k, h: view.clientHeight / k };
  const left = Math.min(0, visible.x), top = Math.min(0, visible.y);
  const w = Math.max(bounds.w, visible.x + visible.w) - left;
  const h = Math.max(bounds.h, visible.y + visible.h) - top;
  const scale = Math.min(118 / w, 60 / h);
  const ox = (126 - w * scale) / 2 - left * scale, oy = (68 - h * scale) / 2 - top * scale;
  miniView = { scale, ox, oy };
  const boxes = shown.map(n => svgElement("rect", {
    x: ox + n.x * scale, y: oy + n.y * scale, width: Math.max(1, width * scale),
    height: Math.max(1, n.h * scale), rx: 1, fill: n.side === "maternal" ? "#d3ac7b" : "#84bca8"
  }));
  $("map").replaceChildren(...boxes, svgElement("rect", {
    x: ox + visible.x * scale, y: oy + visible.y * scale,
    width: visible.w * scale, height: visible.h * scale, rx: 2,
    fill: "#83bba215", stroke: "#9fb5a9", "stroke-width": 0.9
  }));
}

function fit(opening = false) {
  const w = view.clientWidth, h = view.clientHeight;
  const scale = Math.min((w - (w < 650 ? 30 : 90)) / bounds.w, (h - 79) / bounds.h, 1.16);
  const k = Math.max(opening && w < 650 ? 0.75 : 0.018, scale);
  setCamera(w / 2 - bounds.w / 2 * k, Math.max(19, (h - 55 - bounds.h * k) / 2 + 5), k);
}
function preset(value) {
  expanded.clear();
  const depth = value === "all" ? Infinity : Number(value) - 1;
  for (const n of catalog) if (n.parents.length && n.depth < depth) expanded.add(n.key);
  selectedKey = null;
  levels.value = value;
  drawTree();
  fit(value === "3");
}
function toggleBranch(node) {
  const open = expanded.has(node.key);
  const oldX = camera.x + (node.x + width / 2) * camera.k;
  let oldY = camera.y + node.y * camera.k;
  if (open) expanded.delete(node.key);
  else expanded.add(node.key);
  levels.value = "custom";
  drawTree();
  if (!open) {
    const lowest = Math.max(...node.visibleParents.map(p => p.y + p.h));
    oldY = Math.max(15, Math.min(oldY, view.clientHeight - 48 - (lowest - node.y) * camera.k));
  }
  setCamera(oldX - (node.x + width / 2) * camera.k, oldY - node.y * camera.k, camera.k);
  node.el.querySelector(".toggler").focus({ preventScroll: true });
}
function locatePerson(id) {
  const n = byPerson.get(id);
  if (!n) return;
  for (let child = n.parent; child; child = child.parent) expanded.add(child.key);
  selectedKey = n.key;
  levels.value = "custom";
  drawTree();
  const k = Math.max(0.8, Math.min(camera.k, 1.1));
  setCamera(view.clientWidth / 2 - (n.x + width / 2) * k, view.clientHeight / 2 - (n.y + n.h / 2) * k, k);
  n.el.querySelector(".card-open").focus({ preventScroll: true });
}
function pan(direction) {
  const dx = { left: 1, right: -1 }[direction] || 0;
  const dy = { up: 1, down: -1 }[direction] || 0;
  selection.call(zoom.translateBy, dx * Math.min(180, view.clientWidth * 0.28) / camera.k,
    dy * Math.min(145, view.clientHeight * 0.28) / camera.k);
}

$("fit").onclick = () => fit();
$("home").onclick = () => preset("3");
$("zoomin").onclick = () => selection.call(zoom.scaleBy, 1.25);
$("zoomout").onclick = () => selection.call(zoom.scaleBy, 0.8);
$("panpad").onclick = event => {
  const button = event.target.closest("[data-pan]");
  if (button) pan(button.dataset.pan);
};
levels.onchange = () => preset(levels.value);
$("mini").onclick = event => {
  if (!event.detail) return fit();
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform($("map").getScreenCTM().inverse());
  setCamera(view.clientWidth / 2 - (point.x - miniView.ox) / miniView.scale * camera.k,
    view.clientHeight / 2 - (point.y - miniView.oy) / miniView.scale * camera.k, camera.k);
};
view.addEventListener("keydown", e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const direction = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" }[e.key];
  if (direction) pan(direction);
  else if (e.key === "Home") preset("3");
  else if ("+=-_".includes(e.key) && e.key.length === 1) selection.call(zoom.scaleBy, "+=".includes(e.key) ? 1.25 : 0.8);
  else return;
  e.preventDefault();
});

function openPanel(label, html) {
  $("panelLabel").textContent = label;
  panel.setAttribute("aria-label", label);
  $("panelContent").innerHTML = html;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
$("close").onclick = () => panel.close();
panel.onclick = event => {
  if (event.target !== panel) return;
  const r = panel.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close();
};
function showSearch() {
  openPanel("People index", '<h2>Find a person</h2><input id="query" class="findbox" type="search" placeholder="Name or spelling variant" aria-label="Search by name"><div id="results"></div>');
  const query = $("query");
  function update() {
    const needle = normalize(query.value);
    const matches = [...people.values()].filter(p =>
      normalize([p.name, ...(p.aliases || [])].join(" ")).includes(needle));
    matches.sort((a, b) => a.name.localeCompare(b.name));
    const links = matches.map(p => {
      const link = document.createElement("a");
      link.className = "result";
      link.href = personUrl(p.id);
      link.innerHTML = "<span>" + escapeHtml(p.name) + "</span><small>" + escapeHtml(p.birth || "") + "</small>";
      link.onclick = () => panel.close();
      return link;
    });
    $("results").replaceChildren(...links);
    if (!links.length) $("results").textContent = "No matching person.";
  }
  query.oninput = update;
  query.onkeydown = e => { if (e.key === "Enter") $("results").querySelector("a")?.click(); };
  update();
  query.focus();
}
$("find").onclick = showSearch;
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !$("recordViewer").open) {
    e.preventDefault();
    showSearch();
  }
});
$("key").onclick = () => openPanel("Reading the tree",
  '<h2>Tree key</h2><dl class="detail-table">' +
  '<div><dt>Family lines</dt><dd>Green follows Natasha’s father. Gold follows her mother. Each line joins a child to a parent.</dd></div>' +
  '<div><dt>Branches</dt><dd>Use + or − below a card to show or hide that person’s parents.</dd></div>' +
  '<div><dt>Person pages</dt><dd>Select a name to read the family history and open its records.</dd></div>' +
  '<div><dt>Dates</dt><dd>b. means born, d. means died, and c. means approximately.</dd></div>' +
  '<div><dt>Unknown</dt><dd>A dashed card marks a parent whose name is unknown.</dd></div></dl>');

preset("3");
let lastWidth = view.clientWidth, lastHeight = view.clientHeight;
new ResizeObserver(() => {
  const w = view.clientWidth, h = view.clientHeight;
  if (!w || !h || (w === lastWidth && h === lastHeight)) return;
  if (levels.value === "3") fit(true);
  else setCamera(camera.x + (w - lastWidth) / 2, camera.y + (h - lastHeight) / 2, camera.k);
  lastWidth = w;
  lastHeight = h;
}).observe(view);
