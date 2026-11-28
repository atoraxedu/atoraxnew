import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PageRenderer({ html, title, stylesheets = [], bodyClass = 'font-secondary antialiased' }) {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = title || 'Atorax';
    document.body.className = bodyClass || 'font-secondary antialiased';
    window.scrollTo(0, 0);

    // Swap stylesheets to match ONLY this page's exact CSS (prevents Rails/Next CSS collisions)
    if (stylesheets.length > 0) {
      const existing = Array.from(document.querySelectorAll('head link[rel="stylesheet"]'));
      const currentHrefs = existing.map(l => l.getAttribute('href'));
      const needsSwap = stylesheets.length !== currentHrefs.length || stylesheets.some((h, i) => h !== currentHrefs[i]);
      if (needsSwap) {
        existing.forEach(l => l.remove());
        stylesheets.forEach(href => {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = href;
          document.head.appendChild(link);
        });
      }
    }

    const t = setTimeout(() => {
      if (typeof window.__atoraxReinit === 'function') {
        window.__atoraxReinit();
      }
    }, 30);

    const el = containerRef.current;
    const handleClick = (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:')) return;
      e.preventDefault();
      const target = href === 'index.html' ? '/' : '/' + href.replace(/^\//, '').replace(/\.html$/, '');
      navigate(target);
    };

    if (el) el.addEventListener('click', handleClick);
    return () => {
      clearTimeout(t);
      if (el) el.removeEventListener('click', handleClick);
    };
  }, [html, title, stylesheets, bodyClass, navigate]);

  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />;
}
