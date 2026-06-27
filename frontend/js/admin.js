/**
 * admin.js — Admin panel logic
 */
document.addEventListener('DOMContentLoaded', async () => {
  const user = await initNavbar();
  if (!user) return;
  if (user.role !== 'ADMIN') { window.location.href = '/dashboard.html'; return; }

  // Load stats
  const statsRes = await API.admin.stats();
  if (statsRes?.ok) {
    const s = statsRes.data;
    setText('admin-users',      s.totalUsers);
    setText('admin-components', s.totalComponents);
    setText('admin-projects',   s.totalProjects);
    setText('admin-saved',      s.totalSaved);
  }

  // Active tab
  switchTab('users');

  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Modal
  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  document.getElementById('item-form')?.addEventListener('submit', handleFormSubmit);

  document.getElementById('add-component-btn')?.addEventListener('click', () => openModal('component'));
  document.getElementById('add-project-btn')?.addEventListener('click',   () => openModal('project'));
});

let currentTab = 'users';
let editingId   = null;
let editingType = null;

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach(p => p.style.display = p.id === `panel-${tab}` ? 'block' : 'none');

  if (tab === 'users')      loadUsers();
  if (tab === 'components') loadAdminComponents();
  if (tab === 'projects')   loadAdminProjects();
}

// ── Users ─────────────────────────────────────────────────────────────────────
async function loadUsers() {
  const res = await API.admin.users();
  if (!res?.ok) return;
  const tbody = document.getElementById('users-tbody');
  if (!tbody) return;
  tbody.innerHTML = res.data.map(u => `
    <tr>
      <td>${esc(u.id)}</td>
      <td>${esc(u.name)}</td>
      <td>${esc(u.email)}</td>
      <td><span class="badge ${u.role === 'ADMIN' ? 'badge-purple' : 'badge-cyan'}">${esc(u.role)}</span></td>
      <td>${u.createdAt ? esc(u.createdAt.split('T')[0]) : ''}</td>
    </tr>`).join('');
}

// ── Components ────────────────────────────────────────────────────────────────
async function loadAdminComponents() {
  const res = await API.components.list();
  if (!res?.ok) return;
  const tbody = document.getElementById('components-tbody');
  if (!tbody) return;
  tbody.innerHTML = res.data.map(c => `
    <tr>
      <td>${esc(c.id)}</td>
      <td>${esc(c.name)}</td>
      <td><span class="badge badge-cyan">${esc(c.category)}</span></td>
      <td><span class="badge ${diffBadge(c.difficultyLevel)}">${esc(c.difficultyLevel) || 'N/A'}</span></td>
      <td>
        <button class="btn btn-sm btn-secondary" onclick="editItem('component', ${c.id})">✏️ Edit</button>
        <button class="btn btn-sm btn-danger"    onclick="deleteItem('component', ${c.id})">🗑 Delete</button>
      </td>
    </tr>`).join('');
}

// ── Projects ──────────────────────────────────────────────────────────────────
async function loadAdminProjects() {
  const res = await API.projects.list();
  if (!res?.ok) return;
  const tbody = document.getElementById('projects-tbody');
  if (!tbody) return;
  tbody.innerHTML = res.data.map(p => `
    <tr>
      <td>${esc(p.id)}</td>
      <td>${esc(p.name)}</td>
      <td><span class="badge badge-purple">${esc(p.category) || 'N/A'}</span></td>
      <td><span class="badge ${diffBadge(p.difficulty)}">${esc(p.difficulty) || 'N/A'}</span></td>
      <td>
        <button class="btn btn-sm btn-secondary" onclick="editItem('project', ${p.id})">✏️ Edit</button>
        <button class="btn btn-sm btn-danger"    onclick="deleteItem('project', ${p.id})">🗑 Delete</button>
      </td>
    </tr>`).join('');
}

// ── Delete ────────────────────────────────────────────────────────────────────
async function deleteItem(type, id) {
  if (!confirm(`Delete this ${type}?`)) return;
  const res = type === 'component'
    ? await API.components.delete(id)
    : await API.projects.delete(id);
  if (res?.ok) {
    showToast(`${type.charAt(0).toUpperCase()+type.slice(1)} deleted`);
    if (type === 'component') loadAdminComponents();
    else loadAdminProjects();
  } else showToast('Delete failed', 'error');
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function openModal(type, data = null) {
  editingType = type;
  editingId   = data?.id || null;
  const fields = document.getElementById('modal-fields');
  document.getElementById('modal-title').textContent = (editingId ? 'Edit' : 'Add') + ' ' + type.charAt(0).toUpperCase() + type.slice(1);

  if (type === 'component') {
    fields.innerHTML = componentFields(data);
  } else {
    fields.innerHTML = projectFields(data);
  }
  document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  editingId = null; editingType = null;
}

async function editItem(type, id) {
  const res = type === 'component' ? await API.components.get(id) : await API.projects.get(id);
  if (res?.ok) openModal(type, res.data);
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  let res;
  if (editingId) {
    res = editingType === 'component'
      ? await API.components.update(editingId, data)
      : await API.projects.update(editingId, data);
  } else {
    res = editingType === 'component'
      ? await API.components.create(data)
      : await API.projects.create(data);
  }
  if (res?.ok) {
    showToast(`${editingType} ${editingId ? 'updated' : 'created'} successfully`);
    closeModal();
    if (editingType === 'component') loadAdminComponents();
    else loadAdminProjects();
  } else showToast('Save failed', 'error');
}

function componentFields(d = {}) {
  return field('name','Name',d.name,true)
    + field('category','Category',d.category,true)
    + field('description','Description',d.description,false,'textarea')
    + field('difficultyLevel','Difficulty',d.difficultyLevel)
    + field('operatingVoltage','Operating Voltage',d.operatingVoltage)
    + field('interfaceType','Interface Type',d.interfaceType)
    + field('workingPrinciple','Working Principle',d.workingPrinciple,false,'textarea')
    + field('specifications','Specifications',d.specifications,false,'textarea')
    + field('applications','Applications',d.applications,false,'textarea')
    + field('wiringInfo','Wiring Info',d.wiringInfo,false,'textarea')
    + field('usageInstructions','Usage Instructions',d.usageInstructions,false,'textarea')
    + field('imageUrl','Image URL',d.imageUrl)
    + field('youtubeUrl','YouTube URL',d.youtubeUrl)
    + field('purchaseUrl','Purchase URL',d.purchaseUrl);
}

function projectFields(d = {}) {
  return field('name','Name',d.name,true)
    + field('category','Category',d.category,true)
    + field('difficulty','Difficulty',d.difficulty)
    + field('estimatedCost','Estimated Cost',d.estimatedCost)
    + field('estimatedTime','Estimated Time',d.estimatedTime)
    + field('description','Description',d.description,false,'textarea')
    + field('objective','Objective',d.objective,false,'textarea')
    + field('componentsRequired','Components Required',d.componentsRequired,false,'textarea')
    + field('expectedOutput','Expected Output',d.expectedOutput,false,'textarea')
    + field('stepByStep','Step-by-Step Guide',d.stepByStep,false,'textarea')
    + field('sourceCode','Source Code',d.sourceCode,false,'textarea')
    + field('imageUrl','Image URL',d.imageUrl)
    + field('youtubeUrl','YouTube URL',d.youtubeUrl)
    + field('circuitDiagramUrl','Circuit Diagram URL',d.circuitDiagramUrl);
}

function field(name, label, value='', required=false, type='input') {
  const req = required ? 'required' : '';
  const val = value ? esc(value) : '';
  if (type === 'textarea') {
    return `<div class="form-group">
      <label class="form-label">${label}</label>
      <textarea name="${name}" class="form-input" ${req}>${val}</textarea>
    </div>`;
  }
  return `<div class="form-group">
    <label class="form-label">${label}</label>
    <input type="text" name="${name}" class="form-input" value="${val}" ${req}>
  </div>`;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value ?? 0;
}
