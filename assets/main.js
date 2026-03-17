// ── Reveal on Scroll ──
document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  // Active nav link
  const links = document.querySelectorAll('nav a');
  const path = window.location.pathname.split('/').pop();
  links.forEach(l => {
    const href = l.getAttribute('href').split('/').pop();
    if (href === path || (path === '' && href === 'index.html')) {
      l.classList.add('active');
    }
  });
});
