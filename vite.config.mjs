import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { metadonnees } from './src/contenus/metadonnees.js';
import { recolorerCss } from './src/contenus/couleursInterface.js';

function referenceHtml() {
  const source = readFileSync(resolve('reference/StrongMinds_Accueil.html'), 'utf8');
  let entete = source.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  if (entete) {
    entete = entete.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, debut, css, fin) => debut + recolorerCss(css) + fin);
    entete = entete
      .replace(/<title>[^<]*<\/title>/i, '<title>' + metadonnees.titre + '</title>')
      .replace(/<link\b[^>]*\brel=["']icon["'][^>]*>/i, '<link rel="icon" type="image/jpeg" href="/images/logo.jpeg">')
      .replace(
        /(<meta name="description" content=")[^"]*(">)/i,
        (_, debut, fin) => debut + metadonnees.description + fin,
      );
  }
  if (!entete) throw new Error('La capture ne contient pas d’en-tête HTML.');

  return {
    name: 'reference-strongminds',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace('<!-- CAPTURE_HEAD -->', () => entete);
      },
    },
    configureServer(serveur) {
      serveur.middlewares.use((req, res, suite) => {
        if ((req.url || '').split('?')[0] !== '/capture-originale.html') {
          suite();
          return;
        }
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(source);
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'capture-originale.html', source });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), referenceHtml()],
});
