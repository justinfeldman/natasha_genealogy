"use strict";

const profile = $("personView");
const treePage = $("treePage");
const viewer = $("recordViewer");
let activePerson = null, imageScale = 1, fitWidth = "100%";

function profileFacts(p) {
  const rows = [
    ["Born", p.birth], [p.placeLabel, p.place], ["Baptized", p.baptism], ["Birthplace evidence", p.birthplaceNote], ["Died", p.death], ["Place of death", p.deathPlace], ["Buried", p.burial],
    ["Occupation", p.occupation], ["Family livelihood", p.familyWork],
    ["Married", p.marriage], ["Marriage license", p.license], ["Migration", p.migrationNote || p.migration],
    ["In the records", p.detail]
  ];
  return rows.filter(([, value]) => value).map(([label, value]) =>
    '<div class="profile-fact"><dt>' + escapeHtml(label) + '</dt><dd>' + escapeHtml(value) + '</dd></div>'
  ).join("");
}

function familyGroup(label, relatives) {
  if (!relatives.length) return "";
  const links = relatives.map(p => p
    ? '<a class="family-link" href="' + personUrl(p.id) + '">' + escapeHtml(p.name) + '</a>'
    : '<span class="unknown-relative">Unknown</span>');
  return '<div class="family-group"><span>' + label + '</span>' + links.join("") + '</div>';
}

function fileUrl(file) {
  return "sources/" + encodeURIComponent(file);
}
function recordCard(source) {
  const links = source.local.map(file => {
    const label = source.local.length > 1 ? file : "Open full document";
    return '<a href="' + escapeHtml(fileUrl(file)) + '" target="_blank" rel="noopener">' + escapeHtml(label) + ' ↗</a>';
  });
  if (source.url && (!source.local.length || !/(^|\.)ancestry\.com$/i.test(new URL(source.url).hostname))) {
    links.push('<a href="' + escapeHtml(source.url) + '" target="_blank" rel="noopener">Archive reference ↗</a>');
  }
  return '<details class="record-card" id="source-' + source.id + '" data-record="' + source.id + '">' +
    '<summary><span><strong>' + escapeHtml(source.name) + '</strong><small>' + escapeHtml(source.kind) +
    '</small></span></summary><div class="record-body"><p>' + escapeHtml(source.note) + '</p>' +
    (source.citation ? '<p><small>' + escapeHtml(source.citation) + '</small></p>' : "") +
    (links.length ? '<div class="doc-actions">' + links.join("") + '</div>' : "") +
    '<div class="document-mount"></div></div></details>';
}

function mountRecord(details) {
  if (!details.open || details.dataset.loaded) return;
  details.dataset.loaded = "true";
  const record = records.get(details.dataset.record);
  const mount = details.querySelector(".document-mount");
  for (const file of record.local) {
    const caption = record.local.length === 1 ? record.name : record.name + " · " + file;
    const path = fileUrl(file);
    if (/\.(png|jpe?g|webp)$/i.test(file)) {
      const button = document.createElement("button");
      button.className = "record-preview-button";
      button.setAttribute("aria-label", "Enlarge " + caption);
      const image = document.createElement("img");
      image.className = "record-preview";
      image.src = path;
      image.alt = caption;
      image.loading = "lazy";
      button.append(image);
      button.onclick = () => openImage(path, caption);
      mount.append(button);
    } else if (/\.pdf$/i.test(file)) {
      const pdf = document.createElement("iframe");
      pdf.className = "pdf-preview";
      pdf.title = caption;
      pdf.src = path;
      pdf.loading = "lazy";
      mount.append(pdf);
    }
  }
}

function openImage(path, caption, preview) {
  const image = $("viewerImage");
  $("viewerTitle").textContent = caption;
  $("viewerOriginal").href = path;
  image.src = path;
  image.alt = caption;
  imageScale = 1;
  // Story photos range from small portraits to full pages. Start with the whole frame visible.
  fitWidth = preview?.naturalHeight
    ? `min(100%, ${preview.naturalWidth * 2}px, calc((94dvh - 90px) * ${preview.naturalWidth / preview.naturalHeight}))`
    : "100%";
  image.style.width = fitWidth;
  viewer.showModal();
  viewer.querySelector(".viewer-canvas").scrollTo(0, 0);
}
viewer.addEventListener("click", e => {
  const button = e.target.closest("[data-zoom]");
  if (!button) return;
  const action = button.dataset.zoom;
  if (action === "close") return viewer.close();
  imageScale = action === "fit" ? 1 : Math.max(0.25, Math.min(5, imageScale * (action === "in" ? 1.4 : 1 / 1.4)));
  $("viewerImage").style.width = `calc(${fitWidth} * ${imageScale})`;
});
viewer.addEventListener("close", () => $("viewerImage").removeAttribute("src"));

function renderProfile(person, recordId) {
  activePerson = person.id;
  treePage.hidden = true;
  profile.hidden = false;
  $("treeTab").classList.remove("current");
  $("treeTab").removeAttribute("aria-current");
  document.title = person.name + " · Sokol Archive";
  const node = byPerson.get(person.id);
  const parents = person.parents.map(id => people.get(id));
  const children = [...people.values()].filter(p => p.parents.includes(person.id));
  const siblings = [...people.values()].filter(p =>
    p.id !== person.id && p.parents.some(id => id && person.parents.includes(id)));
  const locateLink = node ? '<a href="#locate/' + person.id + '">Locate in tree</a>' : "";
  const relationText = children.length ? '<p>Parent of ' + children.map(p => escapeHtml(p.name)).join(", ") + '</p>' : "";
  const facts = profileFacts(person);
  const portrait = records.get(person.portrait);
  const portraitUrl = portrait && fileUrl(portrait.local[0]);
  const portraitFigure = portrait ? '<figure class="profile-portrait"><button type="button" id="openPortrait" aria-label="Enlarge portrait of ' +
    escapeHtml(person.name) + '"><img class="hero-photo" src="' + escapeHtml(portraitUrl) + '" alt="Portrait of ' +
    escapeHtml(person.name) + '"></button><figcaption><a href="' + personUrl(person.id) + '&amp;record=' +
    escapeHtml(portrait.id) + '">' + escapeHtml(portrait.credit) + '</a></figcaption></figure>' : "";
  profile.innerHTML =
    '<div class="profile-top"><a class="back-tree" href="#tree">← Back to family tree</a>' +
    '<small>Sokol Archive / Person view</small>' + locateLink + '</div>' +
    '<header class="profile-hero">' + portraitFigure + '<div><span class="eyebrow">' + (node ? relation(node) : "Family member") + '</span>' +
    '<h1 id="personName" tabindex="-1">' + escapeHtml(person.name) + '</h1>' + relationText + '</div></header>' +
    '<nav class="profile-nav" aria-label="Profile sections"><button data-section="profileFacts">Life &amp; evidence</button>' +
    '<button data-section="profileDocuments">Documents <b>' + person.refs.length + '</b></button></nav>' +
    '<div class="profile-columns"><div class="profile-main">' +
    '<section class="profile-section" id="profileFacts"><h2>Life &amp; evidence</h2>' +
    (facts ? '<dl class="profile-facts">' + facts + '</dl>' : "") +
    '<div class="profile-note">' + person.story.split("\n\n").map(paragraph =>
      '<p>' + escapeHtml(paragraph) + '</p>').join("") + '</div></section>' +
    '<section class="profile-section" id="profileDocuments"><div class="documents-header"><h2>Documents &amp; sources</h2>' +
    '<input class="record-filter" id="recordFilter" type="search" placeholder="Filter documents" aria-label="Filter documents"></div>' +
    person.refs.map(id => recordCard(records.get(id))).join("") + '<p id="noRecords" hidden>No matching documents.</p></section></div>' +
    '<aside class="profile-aside"><section><h2>Family connections</h2>' +
    familyGroup("Parents", parents) + familyGroup("Spouse", person.spouse ? [people.get(person.spouse)] : []) +
    familyGroup("Children in this tree", children) + familyGroup("Siblings", siblings) +
    stories.forPerson(person.id) + '</section></aside></div>';
  if (portrait) $("openPortrait").onclick = () => openImage(portraitUrl, person.name + " · " + portrait.credit);
  const details = [...profile.querySelectorAll(".record-card")];
  for (const card of details) card.addEventListener("toggle", () => mountRecord(card));
  $("recordFilter").oninput = e => {
    const query = normalize(e.target.value);
    for (const card of details) card.hidden = !normalize(card.textContent).includes(query);
    $("noRecords").hidden = details.some(card => !card.hidden);
  };
  window.scrollTo(0, 0);
  $("personName").focus({ preventScroll: true });
  const requested = details.find(card => card.dataset.record === recordId);
  if (requested) {
    requested.open = true;
    mountRecord(requested);
    requested.scrollIntoView({ block: "start" });
    requested.querySelector("summary").focus({ preventScroll: true });
  }
}
profile.addEventListener("click", e => {
  const section = e.target.closest("[data-section]")?.dataset.section;
  if (section) $(section).scrollIntoView({ block: "start" });
});

function route() {
  if (panel.open) panel.close();
  if (viewer.open) viewer.close();
  const hash = location.hash;
  const storyRoute = hash.match(/^#stories(?:\/([\w-]+))?$/);
  $("storiesView").hidden = !storyRoute;
  $("storiesTab").classList.toggle("current", !!storyRoute);
  if (storyRoute) {
    $("storiesTab").setAttribute("aria-current", "page");
    $("treeTab").classList.remove("current");
    $("treeTab").removeAttribute("aria-current");
    treePage.hidden = profile.hidden = true;
    profile.replaceChildren();
    activePerson = null;
    return stories.render(storyRoute[1]);
  }
  $("storiesView").replaceChildren();
  $("storiesTab").removeAttribute("aria-current");
  // Accept existing Natasha bookmarks and the equivalent Kate-style person URL.
  const match = hash.match(/^#person[=/]([\w-]+)(?:&record=([\w-]+))?$/);
  if (match && people.has(match[1])) return renderProfile(people.get(match[1]), match[2]);
  if (hash.startsWith("#source-")) {
    const recordId = hash.slice(8);
    const owner = [...people.values()].find(p => p.refs.includes(recordId));
    if (owner) return renderProfile(owner, recordId);
  }
  const previousPerson = activePerson;
  activePerson = null;
  treePage.hidden = false;
  profile.hidden = true;
  profile.replaceChildren();
  document.title = "Natasha’s family tree · Sokol Archive";
  $("treeTab").classList.add("current");
  $("treeTab").setAttribute("aria-current", "page");
  window.scrollTo(0, 0);
  const locate = hash.match(/^#locate\/([\w-]+)$/);
  if (locate && byPerson.has(locate[1])) return locatePerson(locate[1]);
  if (previousPerson) {
    const link = $("cards").querySelector('[data-id="' + previousPerson + '"] .card-open');
    (link || view).focus({ preventScroll: true });
  }
}
window.addEventListener("hashchange", route);
route();
