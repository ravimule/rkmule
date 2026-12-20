const buttons = [...document.querySelectorAll('[data-color]')];

function selectTheme(theme) {
  document.documentElement.dataset.theme = theme;
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.color === theme));
  }
}

selectTheme(document.documentElement.dataset.theme || 'indigo');
for (const button of buttons) {
  button.addEventListener('click', () => {
    selectTheme(button.dataset.color);
    try {
      localStorage.setItem('rkmule-theme', button.dataset.color);
    } catch {
      // Theme selection still works when browser storage is unavailable.
    }
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));
}
