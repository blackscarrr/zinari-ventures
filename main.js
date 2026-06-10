/* ═══════════════════════════════════
   ZINARI VENTURES — SHARED JS
   ═══════════════════════════════════ */

// Theme toggle
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  const icon = document.querySelector('.theme-toggle');
  if (icon) icon.textContent = isDark ? '☾' : '☀';
  localStorage.setItem('zinari-theme', isDark ? 'light' : 'dark');
}

// Apply saved theme on load
(function() {
  const saved = localStorage.getItem('zinari-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    const icon = document.querySelector('.theme-toggle');
    if (icon) icon.textContent = saved === 'dark' ? '☀' : '☾';
  }
})();

// Nav scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

function initReveal() {
  document.querySelectorAll('.reveal').forEach(r => revealObserver.observe(r));
}

// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const burger = document.getElementById('hamburger');
  if (menu && burger) {
    menu.classList.toggle('open');
    burger.classList.toggle('open');
  }
}

// Toast notification
function showToast(msg, duration = 3500) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// Active nav link
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  setActiveNav();

  // Re-apply theme icon
  const saved = localStorage.getItem('zinari-theme') || 'dark';
  const icon = document.querySelector('.theme-toggle');
  if (icon) icon.textContent = saved === 'dark' ? '☀' : '☾';
});