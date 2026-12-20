import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { convertirAttributs } from '../src/migration/attributs';

describe('attributs de la capture', () => {
  it('convertit les styles HTML pour le rendu React', () => {
    const styles = { clear: 'both', 'background-color': 'red', '--accent': 'green' };
    const element = {
      attributes: [
        { name: 'class', value: 'contenu' },
        { name: 'style', value: 'clear:both;background-color:red;--accent:green' },
      ],
      style: Object.assign(Object.keys(styles), {
        getPropertyValue: (nom) => styles[nom],
      }),
    };
    const attributs = convertirAttributs(element);
    expect(attributs.style).toEqual({
      clear: 'both',
      backgroundColor: 'red',
      '--accent': 'green',
    });
    expect(renderToStaticMarkup(createElement('div', attributs))).toContain('clear:both');
  });
});
