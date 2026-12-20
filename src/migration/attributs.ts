import type { CSSProperties } from 'react';

function nomStyle(propriete: string) {
  if (propriete.startsWith('--')) return propriete;
  return propriete.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, lettre: string) => lettre.toUpperCase());
}

export function convertirAttributs(element: Pick<HTMLElement, 'attributes' | 'style'>) {
  const attributs: Record<string, string | CSSProperties> & { className?: string; style?: CSSProperties } = {};
  for (const { name, value } of element.attributes) {
    if (name === 'style') {
      attributs.style = Object.fromEntries(Array.from(element.style, propriete => [
        nomStyle(propriete), element.style.getPropertyValue(propriete),
      ])) as CSSProperties;
    } else {
      const nom = ({ class: 'className', for: 'htmlFor', tabindex: 'tabIndex' } as Record<string, string>)[name] || name;
      attributs[nom] = value;
    }
  }
  return attributs;
}
