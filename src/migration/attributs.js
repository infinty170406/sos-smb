function nomStyle(propriete) {
  if (propriete.startsWith('--')) return propriete;
  return propriete
    .replace(/^-ms-/, 'ms-')
    .replace(/-([a-z])/g, (_, lettre) => lettre.toUpperCase());
}

export function convertirAttributs(element) {
  const attributs = {};
  for (const { name, value } of element.attributes) {
    if (name === 'style') {
      // React attend un objet pour style, même si le HTML fournit une chaîne.
      attributs.style = Object.fromEntries(
        Array.from(element.style, (propriete) => [
          nomStyle(propriete),
          element.style.getPropertyValue(propriete),
        ]),
      );
    } else {
      const nom = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex' }[name] || name;
      attributs[nom] = value;
    }
  }
  return attributs;
}
