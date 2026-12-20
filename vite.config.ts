import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

// Le site de développement ne doit pas apparaître dans les résultats de recherche.
function referencement(env: Record<string, string>): Plugin {
  const domaine = env.VITE_URL_SITE?.trim().replace(/\/$/, '');
  const publiable = Boolean(
    env.VITE_API_URL?.trim() && domaine && /^https:\/\/[^/]+$/.test(domaine),
  );
  const pages = [
    '/',
    '/association',
    '/programmes',
    '/actualites',
    '/ressources',
    '/don',
    '/contact',
    '/mentions-legales',
    '/confidentialite',
  ];
  return {
    name: 'referencement-sos-smb',
    apply: 'build',
    transformIndexHtml() {
      return publiable
        ? []
        : [
            {
              tag: 'meta',
              attrs: { name: 'robots', content: 'noindex,nofollow' },
              injectTo: 'head',
            },
          ];
    },
    generateBundle() {
      const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        (publiable
          ? pages
              .map(
                (chemin) =>
                  '  <url><loc>' +
                  domaine!.replaceAll('&', '&amp;').replaceAll('<', '&lt;') +
                  chemin +
                  '</loc></url>',
              )
              .join('\n')
          : '') +
        '\n</urlset>\n';
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
      // Autoriser la lecture du noindex par les moteurs même dans le mode démonstration.
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: publiable
          ? 'User-agent: *\nAllow: /\nSitemap: ' + domaine + '/sitemap.xml\n'
          : 'User-agent: *\nAllow: /\n',
      });
    },
  };
}
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwind(), referencement(loadEnv(mode, '.', 'VITE_'))],
}));
