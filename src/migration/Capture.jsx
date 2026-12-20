import { createElement, useLayoutEffect } from 'react';
import { convertirAttributs } from './attributs';
import { ActionsSoutien, SoutenirAssociation } from './ActionsSoutien';

// Les conteneurs et les sections appartiennent à React. Le contenu interne des
// sections reste issu de la capture pendant cette première étape de migration.
function Bloc({ element }) {
  const attributs = convertirAttributs(element);
  // Les blocs HTML concernés sont affichés en bloc par défaut. Les règles
  // spécifiques de la capture restent prioritaires sur cette utilité Tailwind.
  if (element.matches('main, .entry-content, .layout-section')) {
    attributs.className = [attributs.className, 'tw:block'].filter(Boolean).join(' ');
  }
  const conteneur =
    element.matches('main, .entry-content') || Boolean(element.querySelector('.entry-content'));

  if (!conteneur) {
    return createElement(element.localName, {
      ...attributs,
      dangerouslySetInnerHTML: { __html: element.innerHTML },
    });
  }

  const enfants = Array.from(element.childNodes).flatMap((enfant, index) => {
    if (enfant.nodeType === Node.TEXT_NODE) return [enfant.textContent];
    if (enfant.nodeType !== Node.ELEMENT_NODE) return [];
    return [<Bloc key={enfant.id || index} element={enfant} />];
  });
  return createElement(element.localName, attributs, enfants);
}

function initialiserInteractions(documentCapture) {
  const scripts = [];
  for (const original of documentCapture.body.querySelectorAll(':scope > script')) {
    const script = document.createElement('script');
    let code = original.textContent;
    // Le chargement de la capture est asynchrone. Le navigateur peut avoir
    // déjà émis DOMContentLoaded lorsque le carrousel est initialisé.
    const debut = "window.addEventListener('DOMContentLoaded', function() {";
    if (code.trimStart().startsWith(debut)) {
      code = code.replace(debut, '(function() {').replace(/\}\);\s*$/, '})();');
    }
    // Adapter les libellés créés par le lecteur vidéo historique.
    code = code
      .replace("'Play video — '", "'Lire la vidéo — '")
      .replace("'Open on YouTube'", "'Ouvrir sur YouTube'");
    script.textContent = code;
    document.body.appendChild(script);
    scripts.push(script);
  }
  return () => scripts.forEach((script) => script.remove());
}

export function Capture({ documentCapture }) {
  useLayoutEffect(() => initialiserInteractions(documentCapture), [documentCapture]);
  const blocs = Array.from(documentCapture.body.children)
    .filter((element) => element.localName !== 'script')
    .flatMap((element, index) => [
      <Bloc key={element.id || index} element={element} />,
      ...(element.localName === 'main' ? [<SoutenirAssociation key="soutenir" />] : []),
    ]);
  return (
    <>
      <ActionsSoutien />
      {blocs}
    </>
  );
}
