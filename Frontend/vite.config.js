import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import {
  DEFAULT_OG_IMAGE,
  HOSPITAL_PORTAL_URL,
  SEO_ROUTES,
  SITE_NAME
} from './src/data/seo.js';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeJsonLd(data) {
  return JSON.stringify(data).replaceAll('</', '<\\/');
}

function buildNoscript(route) {
  const navLinks = SEO_ROUTES.map(
    (item) => `<li><a href="${escapeHtml(item.path)}">${escapeHtml(item.heading || item.title)}</a></li>`
  ).join('');

  return `<noscript><main><h1>${escapeHtml(route.heading || SITE_NAME)}</h1><p>${escapeHtml(
    route.description
  )}</p><nav aria-label="Site navigation"><ul>${navLinks}<li><a href="${escapeHtml(
    HOSPITAL_PORTAL_URL
  )}">Shafi SOS Hospital Portal</a></li></ul></nav></main></noscript>`;
}

function injectRouteSeo(template, route) {
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeRobots = escapeHtml(route.robots);
  const safeCanonical = escapeHtml(route.canonical);
  const safeOgType = escapeHtml(route.ogType);
  const safeOgImage = escapeHtml(DEFAULT_OG_IMAGE);
  const jsonLdString = route.jsonLd ? escapeJsonLd(route.jsonLd) : '{}';

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${safeRobots}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${safeOgType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${safeOgImage}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${safeOgImage}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+id="sos-jsonld">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json" id="sos-jsonld">${jsonLdString}</script>`
  );
  html = html.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root"></div>\n    ${buildNoscript(route)}`
  );

  return html;
}

function seoRouteHtmlPlugin() {
  let outDir = 'dist';
  let rootDir = process.cwd();

  return {
    name: 'seo-route-html-plugin',
    apply: 'build',
    configResolved(config) {
      rootDir = config.root;
      outDir = path.resolve(rootDir, config.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, 'utf-8');

      for (const route of SEO_ROUTES) {
        const rendered = injectRouteSeo(template, route);
        if (route.path === '/') {
          fs.writeFileSync(indexPath, rendered, 'utf-8');
        } else {
          const cleanSegment = route.path.replace(/^\/+|\/+$/g, '');
          const routeDir = path.join(outDir, cleanSegment);
          fs.mkdirSync(routeDir, { recursive: true });
          fs.writeFileSync(path.join(routeDir, 'index.html'), rendered, 'utf-8');
        }
      }
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve'
  },
  plugins: [react(), seoRouteHtmlPlugin()]
});
