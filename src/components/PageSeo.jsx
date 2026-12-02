import { useEffect } from 'react';
import { PAGE_SEO, SITE_NAME, SITE_URL } from '../data/seoData';

function upsertMeta(selector, attributes, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => {
      tag.setAttribute(key, value);
    });
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Synchronizes document title and head SEO/Open Graph/Twitter metadata for the active route.
 */
export default function PageSeo({ pageKey }) {
  const seo = PAGE_SEO[pageKey] ?? PAGE_SEO.home;

  useEffect(() => {
    document.title = seo.title;

    upsertMeta('meta[name="description"]', { name: 'description' }, seo.description);
    if (seo.keywords) {
      upsertMeta('meta[name="keywords"]', { name: 'keywords' }, seo.keywords);
    }

    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, seo.title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, seo.description);
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE_NAME);

    const imageValue = SITE_URL ? `${SITE_URL}${seo.ogImage}` : seo.ogImage;
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, imageValue);

    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, seo.description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, imageValue);

    if (SITE_URL) {
      const fullUrl = `${SITE_URL}${seo.path}`;
      upsertMeta('meta[property="og:url"]', { property: 'og:url' }, fullUrl);
      let canonical = document.head.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', fullUrl);
    }
  }, [seo]);

  return null;
}
