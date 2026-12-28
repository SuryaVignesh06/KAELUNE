import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

function setMetaTag(selector: string, attribute: string, value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export function useDocumentMeta(title: string, description: string) {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${pathname === '/' ? '/' : pathname}`;
    document.title = title;
    setMetaTag('meta[name="description"]', 'content', description);
    setMetaTag('meta[property="og:title"]', 'content', title);
    setMetaTag('meta[property="og:description"]', 'content', description);
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'content', title);
    setMetaTag('meta[name="twitter:description"]', 'content', description);
    setMetaTag('link[rel="canonical"]', 'href', canonicalUrl);
  }, [title, description, pathname]);
}
