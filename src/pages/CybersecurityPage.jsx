import React from 'react';
import PageRenderer from '../components/PageRenderer';
import rawHtml from '../data/pages/cybersecurity.html?raw';

const STYLESHEETS = ["https://www.scaler.com/storyblok-assets/_next/static/chunks/0i0oua.dkjlk0.css?dpl=dpl_CeTWzMLJE5iWV5jmd8kNTow68aFG", "https://www.scaler.com/storyblok-assets/_next/static/chunks/010a3u81trtsw.css?dpl=dpl_CeTWzMLJE5iWV5jmd8kNTow68aFG"];
const BODY_CLASS = "font-secondary antialiased";

export default function CybersecurityPage() {
  return <PageRenderer html={rawHtml} title="Cybersecurity &amp; Defense (4 Months) | Atorax" stylesheets={STYLESHEETS} bodyClass={BODY_CLASS} />;
}
