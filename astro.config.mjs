// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Where the site is served from differs by host: Vercel, Netlify and a custom
// domain all serve it at the root, while GitHub Pages serves a project repo
// from /<repo>/. Root is the default because it is the normal case — the Pages
// workflow is the one place that overrides it.
const base = process.env.PUBLIC_BASE_PATH || '/';

// Always the www host, the one that answers without a redirect. Never read it
// from VERCEL_PROJECT_PRODUCTION_URL: that is the project's shortest domain,
// in.prepyo.online, which redirects, so every canonical pointed at a redirect.
const site = process.env.PUBLIC_SITE_URL || 'https://www.prepyo.online';

// When each blog post last changed, for the sitemap's <lastmod>.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const postUpdated = Object.fromEntries(
  readdirSync(blogDir).map(file => [
    `/blog/${file.replace(/\.md$/, '')}/`,
    /^updated: '(.+)'/m.exec(readFileSync(new URL(file, blogDir), 'utf8'))?.[1],
  ]),
);

// Pages that are built but not launched yet stay out of the sitemap. Read from
// the same file consts.ts uses, so there is one switch to flip.
const { koreanLive } = JSON.parse(readFileSync(new URL('./src/data/launch.json', import.meta.url), 'utf8'));
const KOREAN_PATHS = ['/eps-topik-preparation/', '/learn-korean/'];

/**
 * Vite plugin that intercepts and suppresses Windows locked-file EBUSY errors
 * on root system files (e.g. C:\DumpStack.log.tmp) preventing dev server crash.
 * @type {import('vite').Plugin}
 */
const suppressEbusyPlugin = {
  name: 'suppress-ebusy',
  configureServer(server) {
    server.watcher.on('error', (error) => {
      if (error && /** @type {any} */ (error).code === 'EBUSY') {
        return;
      }
      console.error(error);
    });
  },
};

// The marketing site is fully static — every section renders at build time and
// the only runtime JavaScript is the handful of inline scripts that drive the
// nav, the theme toggle and the FAQ accordion.
//
// Pricing is not fetched. It is written into src/data/pricing.ts and has to be
// kept in step with the `plans` table by hand.
export default defineConfig({
  site,
  base,
  integrations: [
    // Needs the resolved `site` above: without it the sitemap has no absolute
    // URLs to write and the integration does nothing.
    sitemap({
      filter: page => koreanLive || !KOREAN_PATHS.some(path => page.includes(path)),
      serialize: item => {
        const post = Object.keys(postUpdated).find(path => item.url.endsWith(path));
        return post ? { ...item, lastmod: postUpdated[post] } : item;
      },
    }),
    // Renders lucide icons as inline SVG at build time, so no icon library
    // ships to the browser.
    icon({ include: { lucide: ['*'] } }),
  ],
  vite: {
    plugins: [suppressEbusyPlugin],
    server: {
      fs: {
        strict: true,
      },
      watch: {
        ignored: [
          '**/*.tmp*',
          '**/*.tmp',
          '**/*~',
          '**/DumpStack.log.tmp',
          '**/hiberfil.sys',
          '**/pagefile.sys',
          '**/node_modules/**',
          '**/.git/**',
        ],
      },
    },
  },
});
