/* script.js
 - Loads projects.json and renders cards
 - Supports search + tag filter and lightweight preview modal
*/

const projectsEl = document.getElementById("projects");
const searchInput = document.getElementById("search");
const tagFilter = document.getElementById("tagFilter");
const noResults = document.getElementById("noResults");

const modal = document.getElementById("previewModal");
const previewFrame = document.getElementById("previewFrame");
const closeModalBtn = document.getElementById("closeModal");

let allProjects = [];

/* fetch projects.json */
async function loadProjects() {
  try {
    const res = await fetch("projects.json", { cache: "no-store" });
    if (!res.ok) throw new Error("projects.json not found");
    allProjects = await res.json();
    renderTagOptions(allProjects);
    renderProjects(allProjects);
  } catch (e) {
    projectsEl.innerHTML = `<p class="muted">Failed to load projects.json — ${e.message}</p>`;
  }
}

/* create tag options */
function renderTagOptions(list) {
  const tags = new Set();
  list.forEach((p) => (p.tags || []).forEach((t) => tags.add(t)));
  const sorted = Array.from(tags).sort();
  sorted.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    tagFilter.appendChild(opt);
  });
}

/* render cards */
function renderProjects(list) {
  projectsEl.innerHTML = "";
  if (!list.length) {
    noResults.hidden = false;
    return;
  }
  noResults.hidden = true;

  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.description || "")}</p>
      <div class="meta">
        ${(p.tags || [])
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join("")}
      </div>
      <div class="actions">
        <a class="btn" href="${safeLink(
          p.url
        )}" target="_blank" rel="noopener noreferrer">Open</a>
        <button class="btn secondary" data-preview="${encodeURI(
          p.preview || p.url
        )}">Preview</button>
        ${
          p.repo
            ? `<a class="btn secondary" href="${safeLink(
                p.repo
              )}" target="_blank" rel="noopener noreferrer">Source</a>`
            : ""
        }
      </div>
    `.trim();

    // preview button behaviour
    const previewBtn = card.querySelector("button[data-preview]");
    previewBtn?.addEventListener("click", () =>
      openPreview(decodeURI(previewBtn.dataset.preview))
    );

    projectsEl.appendChild(card);
  });
}

/* search + filter */
function applyFilters() {
  const q = (searchInput.value || "").trim().toLowerCase();
  const tag = tagFilter.value;

  const filtered = allProjects.filter((p) => {
    const hay = `${p.title} ${p.description || ""} ${(p.tags || []).join(
      " "
    )}`.toLowerCase();
    const matchesQuery = !q || hay.includes(q);
    const matchesTag = !tag || (p.tags || []).includes(tag);
    return matchesQuery && matchesTag;
  });

  renderProjects(filtered);
}

/* preview modal */
function openPreview(url) {
  // safe relative URLs only recommended; avoid mixing with external content that blocks embedding
  previewFrame.src = url;
  modal.setAttribute("aria-hidden", "false");
}
function closePreview() {
  modal.setAttribute("aria-hidden", "true");
  // remove src to stop scripts in iframe
  previewFrame.src = "about:blank";
}

closeModalBtn.addEventListener("click", closePreview);
modal.addEventListener("click", (ev) => {
  if (ev.target === modal) closePreview();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false")
    closePreview();
});

/* small helpers */
function escapeHtml(s = "") {
  return s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])
  );
}
function safeLink(href = "") {
  // if the path is an absolute URL, return it; else prefix with './' to remain relative to site root
  if (/^https?:\/\//i.test(href)) return href;
  return href.replace(/^\.\//, "./");
}

/* events */
searchInput.addEventListener("input", applyFilters);
tagFilter.addEventListener("change", applyFilters);

/* startup */
loadProjects();
