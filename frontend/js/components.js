/**
 * components.js — Components listing page (Static HTML Version)
 */
document.addEventListener('DOMContentLoaded', async () => {
  let currentUser = null;
  if (typeof initNavbar === 'function') {
    currentUser = await initNavbar();
  }

  // Load categories into filter dropdown manually based on static items
  const catSelect = document.getElementById('filter-category');
  const categories = new Set();
  document.querySelectorAll('.component-card').forEach(card => {
      categories.add(card.getAttribute('data-category'));
  });
  
  if (catSelect) {
      categories.forEach(cat => {
          if (!cat) return;
          const opt = document.createElement('option');
          opt.value = cat.toLowerCase(); 
          opt.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
          catSelect.appendChild(opt);
      });
  }

  // Restore URL params
  const params = new URLSearchParams(window.location.search);
  const searchEl = document.getElementById('search-input');
  if (searchEl && params.get('search')) searchEl.value = params.get('search');
  if (catSelect && params.get('category')) catSelect.value = params.get('category');

  // Inject admin Edit/Delete buttons on each card if admin
  if (currentUser && currentUser.role === 'ADMIN') {
    injectAdminButtons();
  }

  loadComponents(); // Initial filter

  // Events
  searchEl?.addEventListener('input', debounce(loadComponents, 400));
  catSelect?.addEventListener('change', loadComponents);
  document.getElementById('clear-filters')?.addEventListener('click', () => {
    if (searchEl) searchEl.value = '';
    if (catSelect) catSelect.value = '';
    loadComponents();
  });
});

function injectAdminButtons() {
  document.querySelectorAll('.component-card').forEach(card => {
    const componentId = card.getAttribute('data-id');
    if (!componentId) return;

    // Avoid double-injecting
    if (card.querySelector('.admin-actions')) return;

    const adminDiv = document.createElement('div');
    adminDiv.className = 'admin-actions';
    adminDiv.innerHTML = `
      <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation(); window.location.href='/admin.html'">✏️ Edit</button>
      <button class="btn btn-sm btn-danger" onclick="event.stopPropagation(); adminDeleteComponent(${componentId}, this)">🗑 Delete</button>
    `;
    card.appendChild(adminDiv);
  });
}

async function adminDeleteComponent(id, btn) {
  if (!confirm('Are you sure you want to delete this component?')) return;
  btn.disabled = true;
  const res = await API.components.delete(id);
  if (res?.ok) {
    const card = btn.closest('.component-card');
    if (card) card.remove();
    showToast('Component deleted successfully');
    loadComponents();
  } else {
    btn.disabled = false;
    showToast('Failed to delete component', 'error');
  }
}

function loadComponents() {
  const searchEl  = document.getElementById('search-input');
  const catSelect = document.getElementById('filter-category');
  const empty     = document.getElementById('empty-state');
  const countEl   = document.getElementById('result-count');
  
  const search = (searchEl?.value || '').trim().toLowerCase();
  const cat    = (catSelect?.value || '').toLowerCase();
  
  const cards = document.querySelectorAll('.component-card');
  let visibleCount = 0;
  
  cards.forEach(card => {
      const cardName = card.getAttribute('data-name') || '';
      const cardCat = card.getAttribute('data-category') || '';
      
      const matchesSearch = !search || cardName.includes(search);
      const matchesCat = !cat || cardCat === cat;
      
      if (matchesSearch && matchesCat) {
          card.style.display = 'flex';
          visibleCount++;
      } else {
          card.style.display = 'none';
      }
  });

  if (countEl) countEl.textContent = `${visibleCount} component${visibleCount !== 1 ? 's' : ''}`;

  if (empty) {
      empty.style.display = visibleCount === 0 ? 'flex' : 'none';
  }
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}
