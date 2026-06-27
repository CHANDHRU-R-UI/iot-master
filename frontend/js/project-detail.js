/**
 * project-detail.js — Single project detail page
 */
document.addEventListener('DOMContentLoaded', async () => {
  await initNavbar();

  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) { window.location.href = '/projects.html'; return; }

  const res = await API.projects.get(id);
  if (!res?.ok) { showToast('Project not found', 'error'); return; }

  const p = res.data;
  document.title = `${p.name} — IoT Master`;
  renderProject(p);
});

function renderProject(p) {
  const heroImg = document.getElementById('hero-img');
  if (heroImg) {
    heroImg.innerHTML = p.imageUrl
      ? `<img src="${esc(p.imageUrl)}" alt="${esc(p.name)}" onerror="this.parentElement.innerHTML='🔧'">`
      : '🔧';
  }

  setText('proj-name',         p.name);
  setText('proj-category',     p.category);
  setText('proj-difficulty',   p.difficulty);
  setText('proj-cost',         p.estimatedCost);
  setText('proj-time',         p.estimatedTime);
  setText('proj-desc',         p.description);
  setText('proj-objective',    p.objective);
  setText('proj-components',   p.componentsRequired);
  setText('proj-output',       p.expectedOutput);
  setCode('proj-source-code',  p.sourceCode);
  setCode('proj-steps',        p.stepByStep);

  const diffBadgeEl = document.getElementById('proj-difficulty-badge');
  if (diffBadgeEl) diffBadgeEl.className = `badge ${diffBadge(p.difficulty)}`;

  // Circuit diagram
  const circuitEl = document.getElementById('circuit-diagram');
  if (circuitEl && p.circuitDiagramUrl) {
    circuitEl.innerHTML = `<img src="${esc(p.circuitDiagramUrl)}" alt="Circuit Diagram" style="max-width:100%">`;
  }

  // YouTube
  const videoWrap = document.getElementById('video-wrap');
  if (videoWrap && p.youtubeUrl) {
    const m = p.youtubeUrl.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
    if (m) videoWrap.innerHTML =
      `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen></iframe></div>`;
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value) el.textContent = value;
}

function setCode(id, value) {
  const el = document.getElementById(id);
  if (el && value) el.textContent = value;
}
