/**
 * profile.js — User profile & saved components
 */
document.addEventListener('DOMContentLoaded', async () => {
  const user = await initNavbar();
  if (!user) return;

  // Fill profile info
  setText('profile-name',   user.name);
  setText('profile-email',  user.email);
  setText('profile-joined', user.createdAt ? user.createdAt.split('T')[0] : '');

  // Role chip
  const roleEl = document.getElementById('profile-role');
  if (roleEl) {
    if (user.role === 'ADMIN') {
      roleEl.innerHTML = '<span class="role-chip-admin">🛡️ Admin</span>';
    } else {
      roleEl.innerHTML = '<span class="role-chip-user">👤 User</span>';
    }
  }

  // Admin banner
  if (user.role === 'ADMIN') {
    const main = document.querySelector('.main-content');
    if (main) {
      const banner = document.createElement('div');
      banner.className = 'admin-banner';
      banner.innerHTML = `<span>🛡️</span><span>You are logged in as <strong>Admin</strong>. Visit the <a href="/admin.html" style="color:#fff;text-decoration:underline">Admin Panel</a> to manage content.</span><span class="role-badge" style="margin-left:auto">ADMIN</span>`;
      main.insertBefore(banner, main.firstChild);
    }
  }

  const avatarEl = document.getElementById('profile-avatar');
  if (avatarEl) avatarEl.textContent = user.name.charAt(0).toUpperCase();

  // Load saved components
  const res = await API.saved.list();
  const grid   = document.getElementById('saved-grid');
  const empty  = document.getElementById('saved-empty');
  const countEl = document.getElementById('saved-count');

  if (!res?.ok) { showToast('Failed to load saved components', 'error'); return; }

  const saved = res.data;
  if (countEl) countEl.textContent = saved.length;

  if (saved.length === 0) {
    if (empty) empty.style.display = 'block';
    return;
  }

  if (grid) {
    grid.innerHTML = saved.map(sc => savedCard(sc)).join('');
  }
});

function savedCard(sc) {
  const c = sc.component;
  if (!c) return '';
  const icon = categoryIcon(c.category);
  const img  = c.imageUrl
    ? `<img src="${esc(c.imageUrl)}" alt="${esc(c.name)}" onerror="this.parentElement.innerHTML='${icon}'">`
    : icon;
  return `
  <div class="item-card fade-in">
    <div class="item-card-img" onclick="location.href='/component-detail.html?id=${c.id}'">${img}</div>
    <div class="item-card-body">
      <div class="item-card-title">${esc(c.name)}</div>
      <div class="item-card-desc">${esc(c.description)}</div>
    </div>
    <div class="item-card-footer">
      <span class="badge badge-cyan">${esc(c.category)}</span>
      <button class="btn btn-sm btn-danger" onclick="unsave(${c.id}, this)">🗑 Remove</button>
    </div>
  </div>`;
}

async function unsave(componentId, btn) {
  btn.disabled = true;
  const res = await API.saved.toggle(componentId);
  if (res?.ok && !res.data.saved) {
    btn.closest('.item-card').remove();
    showToast('Removed from saved list');
  } else {
    btn.disabled = false;
    showToast('Failed to remove', 'error');
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value) el.textContent = value;
}
