/**
 * auth.js — Login & Register page logic
 */
document.addEventListener('DOMContentLoaded', () => {
  // If already logged in, skip to dashboard
  API.auth.me().then(res => {
    if (res && res.ok) window.location.href = '/dashboard.html';
  });

  const loginTab    = document.getElementById('tab-login');
  const registerTab = document.getElementById('tab-register');
  const loginForm   = document.getElementById('login-form');
  const regForm     = document.getElementById('register-form');
  const loginAlert  = document.getElementById('login-alert');
  const regAlert    = document.getElementById('reg-alert');

  // Tab switching
  loginTab.addEventListener('click', () => switchTab('login'));
  registerTab.addEventListener('click', () => switchTab('register'));

  function switchTab(tab) {
    if (tab === 'login') {
      loginTab.classList.add('active'); registerTab.classList.remove('active');
      loginForm.style.display = 'block'; regForm.style.display = 'none';
    } else {
      registerTab.classList.add('active'); loginTab.classList.remove('active');
      regForm.style.display = 'block'; loginForm.style.display = 'none';
    }
  }

  // Check URL param to auto-open register tab
  if (new URLSearchParams(window.location.search).get('tab') === 'register') {
    switchTab('register');
  }

  // ── Login ───────────────────────────────────────────────────────────────────
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = loginForm.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'Signing in…';
    loginAlert.className = 'alert';

    const email    = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Spring Security form login via /api/auth/login (form-urlencoded)
    const res = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      credentials: 'include',
      body: new URLSearchParams({ email, password }),
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok && data.success) {
      window.location.href = '/dashboard.html';
    } else {
      loginAlert.textContent = data.message || 'Invalid credentials';
      loginAlert.className = 'alert alert-error show';
      btn.disabled = false; btn.textContent = 'Sign In';
    }
  });

  // ── Register ─────────────────────────────────────────────────────────────────
  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = regForm.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'Creating account…';
    regAlert.className = 'alert';

    const body = {
      name:            document.getElementById('reg-name').value,
      email:           document.getElementById('reg-email').value,
      password:        document.getElementById('reg-password').value,
      confirmPassword: document.getElementById('reg-confirm').value,
    };

    const res = await API.auth.register(body);

    if (res && res.ok && res.data.success) {
      regAlert.textContent = 'Account created! Redirecting to login…';
      regAlert.className = 'alert alert-success show';
      setTimeout(() => switchTab('login'), 1500);
    } else {
      regAlert.textContent = res?.data?.message || 'Registration failed';
      regAlert.className = 'alert alert-error show';
    }
    btn.disabled = false; btn.textContent = 'Create Account';
  });
});
