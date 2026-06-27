/**
 * projects.js — Projects listing page (Static HTML Version)
 */
document.addEventListener('DOMContentLoaded', async () => {
  if (typeof initNavbar === 'function') await initNavbar();

  // Load categories into filter dropdown manually
  const catSelect = document.getElementById('filter-category');
  const categories = new Set();
  document.querySelectorAll('.project-card').forEach(card => {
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

  loadProjects();

  document.getElementById('search-input')?.addEventListener('input', debounce(loadProjects, 400));
  catSelect?.addEventListener('change', loadProjects);
  document.getElementById('filter-difficulty')?.addEventListener('change', loadProjects);
  document.getElementById('clear-filters')?.addEventListener('click', () => {
    document.getElementById('search-input').value = '';
    if (catSelect) catSelect.value = '';
    document.getElementById('filter-difficulty').value = '';
    loadProjects();
  });
});

function loadProjects() {
  const searchEl  = document.getElementById('search-input');
  const catSelect = document.getElementById('filter-category');
  const diffEl    = document.getElementById('filter-difficulty');
  const empty     = document.getElementById('empty-state');
  const countEl   = document.getElementById('result-count');

  const search = (searchEl?.value || '').trim().toLowerCase();
  const cat    = (catSelect?.value || '').toLowerCase();
  const diff   = (diffEl?.value || '').toLowerCase();
  
  const cards = document.querySelectorAll('.project-card');
  let visibleCount = 0;
  
  cards.forEach(card => {
      const cardTitle = (card.querySelector('.item-card-title')?.textContent || '').toLowerCase();
      const cardCat = card.getAttribute('data-category') || '';
      const cardDiff = card.getAttribute('data-difficulty') || '';
      
      const matchesSearch = !search || cardTitle.includes(search);
      const matchesCat = !cat || cardCat === cat;
      const matchesDiff = !diff || cardDiff === diff;
      
      if (matchesSearch && matchesCat && matchesDiff) {
          card.style.display = 'flex';
          visibleCount++;
      } else {
          card.style.display = 'none';
      }
  });

  if (countEl) countEl.textContent = `${visibleCount} project${visibleCount !== 1 ? 's' : ''}`;
  if (empty) empty.style.display = visibleCount === 0 ? 'flex' : 'none';
}

function debounce(fn, delay) {
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), delay); };
}
