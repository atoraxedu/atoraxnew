import React, { useEffect, useMemo } from 'react';
import rawIndexHtml from '../data/pages/index.html?raw';

const STYLESHEETS = [
  'https://www.scaler.com/storyblok-assets/_next/static/chunks/0i0oua.dkjlk0.css?dpl=dpl_CeTWzMLJE5iWV5jmd8kNTow68aFG',
  'https://www.scaler.com/storyblok-assets/_next/static/chunks/010a3u81trtsw.css?dpl=dpl_CeTWzMLJE5iWV5jmd8kNTow68aFG',
];

export default function AtoraxPageShell({ title, children }) {
  const { headerHtml, footerHtml } = useMemo(() => {
    const hMatch =
      rawIndexHtml.match(/<header[\s\S]*?<\/header>/i) ||
      rawIndexHtml.match(/<nav[\s\S]*?<\/nav>/i);
    const fMatch = rawIndexHtml.match(/<footer[\s\S]*?<\/footer>/i);
    return {
      headerHtml: hMatch ? hMatch[0] : '',
      footerHtml: fMatch ? fMatch[0] : '',
    };
  }, []);

  useEffect(() => {
    document.title = title || 'Atorax';
    document.body.className = 'font-secondary antialiased';
    window.scrollTo(0, 0);

    const existing = Array.from(document.querySelectorAll('head link[rel="stylesheet"]'));
    const currentHrefs = existing.map((l) => l.getAttribute('href'));
    const needsSwap =
      STYLESHEETS.length !== currentHrefs.length ||
      STYLESHEETS.some((h, i) => h !== currentHrefs[i]);
    if (needsSwap) {
      existing.forEach((l) => l.remove());
      STYLESHEETS.forEach((href) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
      });
    }

    const t = setTimeout(() => {
      if (typeof window.__atoraxReinit === 'function') {
        window.__atoraxReinit();
      }
    }, 30);
    return () => clearTimeout(t);
  }, [title]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', color: '#0f172a' }}>
      <div dangerouslySetInnerHTML={{ __html: headerHtml }} />
      {children}
      <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
    </div>
  );
}
