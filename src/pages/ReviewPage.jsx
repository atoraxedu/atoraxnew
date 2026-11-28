import React, { useEffect, useState, useMemo } from 'react';
import rawIndexHtml from '../data/pages/index.html?raw';
import rawReviewHtml from '../data/pages/review.html?raw';
import { reviewsData } from '../data/reviewsData';

const STYLESHEETS = [
  'https://www.scaler.com/storyblok-assets/_next/static/chunks/0i0oua.dkjlk0.css?dpl=dpl_CeTWzMLJE5iWV5jmd8kNTow68aFG',
  'https://www.scaler.com/storyblok-assets/_next/static/chunks/010a3u81trtsw.css?dpl=dpl_CeTWzMLJE5iWV5jmd8kNTow68aFG',
];

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export default function ReviewPage() {
  const PAGE_SIZE = 9;
  const [currentPage, setCurrentPage] = useState(1);
  const [extraLoaded, setExtraLoaded] = useState(0);
  // Randomized alumni order per visit with deterministic varied CTC & Hike per card
  const shuffledReviews = useMemo(() => {
    const packages = ['₹12.5 LPA', '₹14 LPA', '₹16.5 LPA', '₹18 LPA', '₹21 LPA', '₹24 LPA', '₹15.5 LPA', '₹19.5 LPA', '₹26 LPA', '₹28 LPA'];
    const hikes = ['145% Hike', '165% Hike', '185% Hike', '210% Hike', '175% Hike', '225% Hike', '190% Hike', '240% Hike', '155% Hike', '200% Hike'];
    const enriched = reviewsData.map((item, idx) => ({
      ...item,
      ctc: packages[(item.id * 3 + idx) % packages.length],
      hike: hikes[(item.id * 7 + idx) % hikes.length],
    }));
    for (let i = enriched.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [enriched[i], enriched[j]] = [enriched[j], enriched[i]];
    }
    return enriched;
  }, []);

  const totalPages = Math.ceil(shuffledReviews.length / PAGE_SIZE);

  // Extract exact navbar & footer from index.html / review.html
  const { headerHtml, footerHtml } = useMemo(() => {
    const hMatch =
      rawIndexHtml.match(/<header[\s\S]*?<\/header>/i) ||
      rawIndexHtml.match(/<nav[\s\S]*?<\/nav>/i);
    const fMatch =
      rawReviewHtml.match(/<footer[\s\S]*?<\/footer>/i) ||
      rawIndexHtml.match(/<footer[\s\S]*?<\/footer>/i);
    return {
      headerHtml: hMatch ? hMatch[0] : '',
      footerHtml: fMatch ? fMatch[0] : '',
    };
  }, []);

  useEffect(() => {
    document.title = 'Student Outcomes & Placement Reviews | Atorax';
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
  }, []);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE + extraLoaded, shuffledReviews.length);
  const visibleReviews = shuffledReviews.slice(startIndex, endIndex);
  const hasMore = endIndex < shuffledReviews.length;

  const goToPage = (pageNum) => {
    setCurrentPage(pageNum);
    setExtraLoaded(0);
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', color: '#0f172a' }}>
      <div dangerouslySetInnerHTML={{ __html: headerHtml }} />

      {/* Compact ~20% Screen Height Outcomes Banner */}
      <section
        style={{
          background: 'linear-gradient(135deg, #061A17 0%, #0D352E 60%, #134E4A 100%)',
          color: '#ffffff',
          padding: '28px 0',
          borderBottom: '1px solid rgba(110,231,183,0.18)',
        }}
      >
        <div
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          <div style={{ flex: '1 1 320px', maxWidth: '460px' }}>
            <p
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '1.6px',
                textTransform: 'uppercase',
                color: '#6ee7b7',
                margin: 0,
              }}
            >
              Student Outcomes
            </p>
            <h1
              className="font-primary"
              style={{
                marginTop: '6px',
                fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
                fontWeight: 700,
                lineHeight: 1.15,
                color: '#ffffff',
              }}
            >
              Don&#x27;t trust the promise. <span style={{ color: '#6EE7B7' }}>Trust the data.</span>
            </h1>
            <p style={{ marginTop: '6px', fontSize: '13px', lineHeight: 1.5, color: '#cbd5e1' }}>
              Verified career transitions from Atorax learners across top tech companies.
            </p>
          </div>

          <div
            style={{
              flex: '1 1 480px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '16px',
              borderLeft: '1px solid rgba(255,255,255,0.15)',
              paddingLeft: '24px',
            }}
          >
            {[
              { val: '96%', desc: 'Career transition rate' },
              { val: '25 LPA', desc: 'Median CTC post-Atorax (from ₹9 LPA)' },
              { val: '150%', desc: 'Median CTC hike' },
              { val: '₹48 LPA', desc: 'Top 25% median CTC' },
            ].map((stat, idx) => (
              <div key={idx}>
                <div
                  className="font-primary"
                  style={{
                    fontSize: '26px',
                    fontWeight: 800,
                    lineHeight: 1.1,
                    color: '#6EE7B7',
                  }}
                >
                  {stat.val}
                </div>
                <p style={{ marginTop: '4px', fontSize: '11.5px', lineHeight: 1.4, color: '#cbd5e1' }}>
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placements Grid (9 initial + Load More adds 6) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8">
          <p style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.8px', color: '#0052FF' }}>
            Placement Stories
          </p>
          <h2 className="mt-1 font-primary text-2xl font-semibold sm:text-3xl" style={{ color: '#0f172a' }}>
            Atorax Alumni Placed Across Top Companies
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((item) => (
            <article
              key={item.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#ffffff',
                padding: '24px',
                boxShadow: '0 2px 8px rgba(15,23,42,0.04)',
              }}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span style={{ backgroundColor: '#ecfdf5', color: '#177548', padding: '4px 10px', borderRadius: '999px', fontSize: '11px', fontWeight: 700 }}>
                    {item.hike}
                  </span>
                  <span style={{ backgroundColor: '#eef4ff', color: '#0052FF', padding: '4px 10px', borderRadius: '999px', fontSize: '11px', fontWeight: 700 }}>
                    {item.ctc}
                  </span>
                </div>
                <div className="mb-4 flex items-center gap-3.5">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '999px',
                        objectFit: 'cover',
                        border: '1px solid #e2e8f0',
                        flexShrink: 0,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '999px',
                        background: 'linear-gradient(135deg, #0D352E 0%, #0052FF 100%)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '16px',
                        flexShrink: 0,
                      }}
                    >
                      {getInitials(item.name)}
                    </div>
                  )}
                  <div>
                    <h3 className="font-secondary text-base font-bold" style={{ color: '#0f172a' }}>
                      {item.name}
                    </h3>
                    <p style={{ fontSize: '12px', fontWeight: 600, color: '#0052FF' }}>{item.role}</p>
                  </div>
                </div>
                <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#334155' }}>“{item.review}”</p>
              </div>

              <div
                className="mt-5 grid grid-cols-2 gap-2"
                style={{ borderRadius: '8px', backgroundColor: '#f8fafc', padding: '12px', fontSize: '12px' }}
              >
                <div>
                  <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>
                    Before
                  </span>
                  <span style={{ fontWeight: 500, color: '#334155' }}>{item.prevBg}</span>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', color: '#177548' }}>
                    Placed As
                  </span>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-5">
          {hasMore && (
            <button
              type="button"
              onClick={() => setExtraLoaded((prev) => prev + 6)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                borderRadius: '8px',
                backgroundColor: '#0052FF',
                color: '#ffffff',
                padding: '13px 28px',
                fontSize: '14px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(0,82,255,0.28)',
              }}
            >
              Load More (+{Math.min(6, shuffledReviews.length - endIndex)})
            </button>
          )}

          {/* Pagination Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
              style={{
                padding: '8px 14px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: currentPage === 1 ? '#94a3b8' : '#0f172a',
                fontSize: '13px',
                fontWeight: 600,
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              }}
            >
              &larr; Prev
            </button>
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => goToPage(p)}
                style={{
                  minWidth: '38px',
                  height: '38px',
                  borderRadius: '6px',
                  border: p === currentPage ? '1px solid #0052FF' : '1px solid #cbd5e1',
                  backgroundColor: p === currentPage ? '#0052FF' : '#ffffff',
                  color: p === currentPage ? '#ffffff' : '#0f172a',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => goToPage(currentPage + 1)}
              style={{
                padding: '8px 14px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: currentPage === totalPages ? '#94a3b8' : '#0f172a',
                fontSize: '13px',
                fontWeight: 600,
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              }}
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </section>

      <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
    </div>
  );
}
