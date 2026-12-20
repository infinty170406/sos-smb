import { defineConfig, type Plugin } from 'vite';
import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

// Servir la capture sans transformation HTML ni injection du client Vite.
function servirCapture(fichier: string) {
  return (req: IncomingMessage, res: ServerResponse, suite: () => void) => {
    const chemin = (req.url || '/').split('?')[0];
    if (!['/', '/index.html'].includes(chemin) || !['GET', 'HEAD'].includes(req.method || '')) {
      suite();
      return;
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const flux = createReadStream(fichier);
    flux.on('error', () => {
      if (!res.headersSent) res.statusCode = 500;
      res.end();
    });
    flux.pipe(res);
  };
}

function captureLocale(): Plugin {
  return {
    name: 'capture-html-strongminds',
    configureServer(serveur) {
      serveur.middlewares.use(servirCapture(resolve(serveur.config.root, 'index.html')));
    },
    configurePreviewServer(serveur) {
      serveur.middlewares.use(servirCapture(resolve(serveur.config.root, serveur.config.build.outDir, 'index.html')));
    },
  };
}

export default defineConfig({
  appType: 'custom',
  plugins: [captureLocale()],
});
