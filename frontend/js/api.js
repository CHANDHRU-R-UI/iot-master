/**
 * api.js — Simple API helper for IoT Master
 * Backend: http://localhost:8080
 * All calls use session cookies automatically.
 */

const BASE = 'http://localhost:8080';

// Returns true if currently on the login/index page (avoid redirect loops)
function isLoginPage() {
  const p = window.location.pathname;
  return p === '/' || p.endsWith('/index.html') || p.endsWith('/login.html');
}

function redirectToLogin() {
  if (!isLoginPage()) window.location.href = '/index.html';
}

async function call(method, url, body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
  };
  if (body) opts.body = JSON.stringify(body);
  try {
    const res = await fetch(BASE + url, opts);
    if (res.status === 401) { redirectToLogin(); return null; }
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    console.error('API error:', url, err);
    return null;
  }
}

// ── Auth ──────────────────────────────────────────────────────────────────
async function login(email, password) {
  const res = await fetch(BASE + '/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    credentials: 'include',
    body: new URLSearchParams({ email, password }),
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, data };
}

async function register(body) {
  return call('POST', '/api/auth/register', body);
}

async function logout() {
  return call('POST', '/api/auth/logout');
}

async function getMe() {
  return call('GET', '/api/auth/me');
}

// ── Dashboard ────────────────────────────────────────────────────────────
async function getStats() {
  return call('GET', '/api/dashboard/stats');
}

// ── Components ───────────────────────────────────────────────────────────
async function getComponents(search, category) {
  const params = new URLSearchParams();
  if (search)   params.append('search', search);
  if (category) params.append('category', category);
  return call('GET', '/api/components?' + params);
}

async function getComponent(id)        { return call('GET', `/api/components/${id}`); }
async function getCategories()         { return call('GET', '/api/components/categories'); }
async function createComponent(data)   { return call('POST', '/api/admin/components', data); }
async function updateComponent(id, data){ return call('PUT', `/api/admin/components/${id}`, data); }
async function deleteComponent(id)     { return call('DELETE', `/api/admin/components/${id}`); }

// ── Projects ─────────────────────────────────────────────────────────────
async function getProjects(search, category, difficulty) {
  const params = new URLSearchParams();
  if (search)     params.append('search', search);
  if (category)   params.append('category', category);
  if (difficulty) params.append('difficulty', difficulty);
  return call('GET', '/api/projects?' + params);
}

async function getProject(id)        { return call('GET', `/api/projects/${id}`); }
async function createProject(data)   { return call('POST', '/api/admin/projects', data); }
async function updateProject(id, data){ return call('PUT', `/api/admin/projects/${id}`, data); }
async function deleteProject(id)     { return call('DELETE', `/api/admin/projects/${id}`); }

// ── Saved ─────────────────────────────────────────────────────────────────
async function getSaved()             { return call('GET', '/api/saved'); }
async function toggleSaved(id)        { return call('POST', `/api/saved/${id}/toggle`); }
async function savedStatus(id)        { return call('GET', `/api/saved/${id}/status`); }

// ── Admin ─────────────────────────────────────────────────────────────────
async function adminStats()           { return call('GET', '/api/admin/stats'); }
async function adminUsers()           { return call('GET', '/api/admin/users'); }

// ── Helpers ───────────────────────────────────────────────────────────────
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function toast(msg, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
  el.innerHTML = `<span>${icon}</span><span>${esc(msg)}</span>`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

// Alias — many pages call showToast() directly
window.showToast = toast;

function diffBadge(d) {
  if (!d) return 'badge-gray';
  const m = { beginner:'badge-green', intermediate:'badge-orange', advanced:'badge-red' };
  return m[d.toLowerCase()] || 'badge-gray';
}

function categoryIcon(cat) {
  if (!cat) return '🔌';
  const c = cat.toLowerCase();
  if (c.includes('sensor'))        return '📡';
  if (c.includes('display'))       return '📺';
  if (c.includes('actuator'))      return '⚙️';
  if (c.includes('microcontroller'))return '🧠';
  if (c.includes('communication')) return '📶';
  if (c.includes('power'))         return '🔋';
  if (c.includes('motor'))         return '🔄';
  return '🔌';
}

// Auto-setup navbar on every page
async function initNavbar() {
  const res = await getMe();
  if (!res || !res.ok) {
    redirectToLogin();
    return null;
  }
  const user = res.data;

  const avatar = document.getElementById('user-avatar');
  if (avatar) avatar.textContent = user.name.charAt(0).toUpperCase();

  const badgeName = document.getElementById('user-badge-name');
  if (badgeName) badgeName.textContent = user.name;

  const username = document.getElementById('user-display-name');
  if (username) username.textContent = user.name;

  if (user.role === 'ADMIN') {
    const adminLink = document.getElementById('nav-admin');
    if (adminLink) adminLink.style.display = '';

    // Show ADMIN badge in user-badge area
    const badgeName = document.getElementById('user-badge-name');
    if (badgeName) {
      badgeName.innerHTML = `${esc(user.name)} <span class="role-badge">ADMIN</span>`;
    }
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      logoutBtn.disabled = true;
      logoutBtn.textContent = 'Logging out…';
      try {
        await logout();
      } catch(e) { /* ignore */ }
      window.location.href = '/index.html';
    });
  }

  return user;
}

// ── Export API ────────────────────────────────────────────────────────────
window.API = {
  auth: { login, register, logout, me: getMe },
  dashboard: { stats: getStats },
  components: {
    list: getComponents,
    get: getComponent,
    categories: getCategories,
    create: createComponent,
    update: updateComponent,
    delete: deleteComponent
  },
  projects: {
    list: getProjects,
    get: getProject,
    categories: getCategories,
    create: createProject,
    update: updateProject,
    delete: deleteProject
  },
  saved: {
    list: getSaved,
    toggle: toggleSaved,
    status: savedStatus
  },
  admin: {
    stats: adminStats,
    users: adminUsers
  }
};
