import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { pages } from './src/contenus/metadonnees';
import { actualites, ressources } from './src/contenus/pagesPubliques';
import { baseApi, origine, originesImages } from './src/services/configuration';
import deploiement from './vercel.json';

function publication(site: string, api: string, images: string[]): Plugin {
  const connect = api.startsWith('https:') ? new URL(api).origin : '';
  return {
    name: 'publication-sos',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          injectTo: 'head-prepend',
          attrs: {
            'http-equiv': 'Content-Security-Policy',
            content:
              "default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; img-src 'self' data: " +
              images.join(' ') +
              "; connect-src 'self' " +
              connect,
          },
        },
        {
          tag: 'meta',
          injectTo: 'head',
          attrs: { name: 'robots', content: site ? 'index, follow' : 'noindex, nofollow' },
        },
      ];
    },
    generateBundle() {
      const chemins = Object.keys(pages);
      if (!api)
        for (const [type, publications] of Object.entries({ actualites, ressources })) {
          for (const article of publications) chemins.push('/' + type + '/' + article.id);
        }
      if (site)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source:
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            chemins.map((chemin) => '<url><loc>' + site + chemin + '</loc></url>').join('\n') +
            '\n</urlset>\n',
        });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source:
          'User-agent: *\n' +
          (site ? 'Allow: /\nSitemap: ' + site + '/sitemap.xml\n' : 'Disallow: /\n'),
      });
    },
  };
}
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const api = baseApi(env.VITE_API_URL);
  const images = originesImages(env.VITE_ORIGINES_IMAGES);
  const production =
    process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined;
  const site =
    process.env.VERCEL_ENV === 'preview'
      ? ''
      : origine(env.VITE_URL_SITE || (production ? 'https://' + production : ''));
  return {
    plugins: [react(), tailwindcss(), publication(site, api, images)],
    define: { 'import.meta.env.VITE_URL_SITE': JSON.stringify(site) },
    preview: {
      headers: Object.fromEntries(
        deploiement.headers[0].headers.map(({ key, value }) => [key, value]),
      ),
    },
  };
});
