// Navigation locale de consultation. Aucun script du site source n’est exécuté.
document.addEventListener('click', (event) => {
  const lien = event.target.closest('a');
  if (!lien) return;
  const menu = document.getElementById('slideout-menu');
  if (lien.id === 'slideout-trigger' || lien.id === 'nav-close') {
    event.preventDefault();
    menu?.classList.toggle('open');
    lien.setAttribute('aria-expanded', String(menu?.classList.contains('open')));
  } else if (lien.getAttribute('href') === '#') {
    event.preventDefault();
    const item = lien.closest('li.menu-item-has-children');
    if (item) item.classList.toggle('active');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') document.getElementById('slideout-menu')?.classList.remove('open');
});
document.addEventListener('submit', (event) => event.preventDefault());
