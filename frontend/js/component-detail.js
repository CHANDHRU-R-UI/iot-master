/**
 * component-detail.js — Single component detail page
 */
document.addEventListener('DOMContentLoaded', async () => {
  await initNavbar();

  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) { window.location.href = '/components.html'; return; }

  const res = await API.components.get(id);
  if (!res || !res.ok) { showToast('Component not found', 'error'); return; }

  const c = res.data;
  document.title = `${c.name} — IoT Master`;

  renderDetail(c);

  // Save/unsave button
  const saveBtn = document.getElementById('save-btn');
  if (saveBtn) {
    const statusRes = await API.saved.status(id);
    if (statusRes?.ok) setSaved(saveBtn, statusRes.data.saved);

    saveBtn.addEventListener('click', async () => {
      const toggleRes = await API.saved.toggle(id);
      if (toggleRes?.ok) {
        setSaved(saveBtn, toggleRes.data.saved);
        showToast(toggleRes.data.message, 'success');
      }
    });
  }
});

function setSaved(btn, saved) {
  btn.classList.toggle('saved', saved);
  btn.innerHTML = saved ? '⭐ Saved' : '☆ Save';
}

function renderDetail(c) {
  const icon = categoryIcon(c.category);

  // Hero image
  const heroImg = document.getElementById('hero-img');
  if (heroImg) {
    heroImg.innerHTML = c.imageUrl
      ? `<img src="${esc(c.imageUrl)}" alt="${esc(c.name)}" onerror="this.parentElement.innerHTML='${icon}'">`
      : icon;
  }

  setText('comp-name',        c.name);
  setText('comp-category',    c.category);
  setText('comp-difficulty',  c.difficultyLevel);
  setText('comp-voltage',     c.operatingVoltage);
  setText('comp-interface',   c.interfaceType);
  setText('comp-desc',        c.description);
  setText('comp-working',     c.workingPrinciple);
  setText('comp-specs',       c.specifications);
  setText('comp-wiring',      c.wiringInfo);
  setText('comp-usage',       c.usageInstructions);
  setText('comp-applications',c.applications);

  // Purchase link
  const buyBtn = document.getElementById('buy-btn');
  if (buyBtn && c.purchaseUrl) {
    buyBtn.href = c.purchaseUrl;
    buyBtn.style.display = 'inline-flex';
  }

  // YouTube embed
  const videoWrap = document.getElementById('video-wrap');
  if (videoWrap && c.youtubeUrl) {
    const embedId = extractYoutubeId(c.youtubeUrl);
    if (embedId) {
      videoWrap.innerHTML = `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${embedId}" allowfullscreen></iframe></div>`;
    }
  }

  // Badge colour
  const diffEl = document.getElementById('comp-difficulty-badge');
  if (diffEl) diffEl.className = `badge ${diffBadge(c.difficultyLevel)}`;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value) el.textContent = value;
  else if (el) { el.closest('.info-card') && (el.closest('.info-card').style.display = 'none'); }
}

function extractYoutubeId(url) {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}
