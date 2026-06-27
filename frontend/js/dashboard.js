/**
 * dashboard.js — Dashboard page logic
 */
document.addEventListener('DOMContentLoaded', async () => {
  const user = await initNavbar();
  if (!user) return;

  // Welcome message
  const welcome = document.getElementById('welcome-name');
  if (welcome) welcome.textContent = user.name;

  // Admin banner for admin users
  if (user.role === 'ADMIN') {
    const main = document.querySelector('.main-content');
    if (main) {
      const banner = document.createElement('div');
      banner.className = 'admin-banner';
      banner.style.marginBottom = '1.5rem';
      banner.innerHTML = `<span>🛡️</span><span>You are logged in as <strong>Admin</strong>. Go to the <a href="/admin.html" style="color:#fff;text-decoration:underline">Admin Panel</a> to manage users, components &amp; projects.</span><span class="role-badge" style="margin-left:auto">ADMIN</span>`;
      main.insertBefore(banner, main.firstChild);
    }
  }

  // Load stats
  const res = await API.dashboard.stats();
  if (!res || !res.ok) return;
  const { totalComponents, totalProjects, savedComponents, recentComponents, recentProjects } = res.data;

  setStatValue('stat-components', totalComponents);
  setStatValue('stat-projects',   totalProjects);
  setStatValue('stat-saved',      savedComponents);

  // Recent components
  const compGrid = document.getElementById('recent-components');
  if (compGrid && recentComponents) {
    compGrid.innerHTML = recentComponents.map(c => componentCard(c)).join('');
  }

  // Recent projects
  const projGrid = document.getElementById('recent-projects');
  if (projGrid && recentProjects) {
    projGrid.innerHTML = recentProjects.map(p => projectCard(p)).join('');
  }
});

function setStatValue(id, value) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = '0';
    animateCount(el, value);
  }
}

function animateCount(el, target) {
  const duration = 800;
  const step     = target / (duration / 16);
  let   current  = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { el.textContent = target; clearInterval(timer); }
    else el.textContent = Math.floor(current);
  }, 16);
}

function componentCard(c) {
  const icon = categoryIcon(c.category);
  const img  = c.imageUrl
    ? `<img src="${esc(c.imageUrl)}" alt="${esc(c.name)}" onerror="this.parentElement.innerHTML='${icon}'">`
    : icon;
  return `
  <div class="item-card" onclick="location.href='/component-detail.html?id=${c.id}'">
    <div class="item-card-img">${img}</div>
    <div class="item-card-body">
      <div class="item-card-title">${esc(c.name)}</div>
      <div class="item-card-desc">${esc(c.description)}</div>
    </div>
    <div class="item-card-footer">
      <span class="badge badge-cyan">${esc(c.category)}</span>
      <span class="badge ${diffBadge(c.difficultyLevel)}">${esc(c.difficultyLevel) || 'N/A'}</span>
    </div>
  </div>`;
}

function projectCard(p) {
  const img = p.imageUrl
    ? `<img src="${esc(p.imageUrl)}" alt="${esc(p.name)}" onerror="this.parentElement.innerHTML='🔧'">`
    : '🔧';
  return `
  <div class="item-card" onclick="location.href='/project-detail.html?id=${p.id}'">
    <div class="item-card-img">${img}</div>
    <div class="item-card-body">
      <div class="item-card-title">${esc(p.name)}</div>
      <div class="item-card-desc">${esc(p.description)}</div>
    </div>
    <div class="item-card-footer">
      <span class="badge badge-purple">${esc(p.category) || 'General'}</span>
      <span class="badge ${diffBadge(p.difficulty)}">${esc(p.difficulty) || 'N/A'}</span>
    </div>
  </div>`;
}
