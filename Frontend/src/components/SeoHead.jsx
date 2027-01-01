import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { DEFAULT_OG_IMAGE, SITE_NAME, getSeoForPath } from '../data/seo';

function upsertMeta(selector, attributes, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => {
      el.setAttribute(key, value);
    });
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeoForPath(pathname);

    document.title = seo.title;

    upsertMeta('meta[name="description"]', { name: 'description' }, seo.description);
    upsertMeta('meta[name="robots"]', { name: 'robots' }, seo.robots);
    upsertLink('canonical', seo.canonical);

    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, seo.ogType);
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE_NAME);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, seo.title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, seo.description);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, seo.canonical);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, DEFAULT_OG_IMAGE);

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, seo.description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, DEFAULT_OG_IMAGE);

    const scriptId = 'sos-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (seo.jsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.type = 'application/ld+json';
        scriptEl.id = scriptId;
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(seo.jsonLd);
    } else if (scriptEl) {
      scriptEl.textContent = '{}';
    }
  }, [pathname]);

  return null;
}
