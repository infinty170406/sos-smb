// Les éléments restent visibles si les animations sont indisponibles.
export function activerAnimations() {
  if (!('IntersectionObserver' in window) || !('matchMedia' in window)) return;
  const mouvement = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mouvement.matches) return;
  const observation = new IntersectionObserver(
    (entrees) => {
      for (const entree of entrees) {
        if (entree.isIntersecting) {
          entree.target.classList.remove('apparition-en-attente');
          observation.unobserve(entree.target);
        }
      }
    },
    { threshold: 0 },
  );
  const surveillees = new WeakSet<Element>();
  function inscrire() {
    document.querySelectorAll('main .layout-section').forEach((element) => {
      if (surveillees.has(element)) return;
      surveillees.add(element);
      // Ne jamais masquer une section déjà visible au chargement ou lors d’un lien direct.
      if (element.getBoundingClientRect().top > window.innerHeight + 80 && !window.location.hash) {
        element.classList.add('apparition-en-attente');
        observation.observe(element);
      }
    });
  }
  const mutations = new MutationObserver(inscrire);
  mutations.observe(document.getElementById('root')!, { childList: true, subtree: true });
  mouvement.addEventListener(
    'change',
    () => {
      if (!mouvement.matches) return;
      observation.disconnect();
      mutations.disconnect();
      document
        .querySelectorAll('.apparition-en-attente')
        .forEach((el) => el.classList.remove('apparition-en-attente'));
    },
    { once: true },
  );
}
