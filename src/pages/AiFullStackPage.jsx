import React from 'react';
import PageRenderer from '../components/PageRenderer';
import rawHtml from '../data/pages/ai-full-stack.html?raw';

const STYLESHEETS = ["https://www.scaler.com/storyblok-assets/_next/static/chunks/0i0oua.dkjlk0.css?dpl=dpl_CeTWzMLJE5iWV5jmd8kNTow68aFG", "https://www.scaler.com/storyblok-assets/_next/static/chunks/010a3u81trtsw.css?dpl=dpl_CeTWzMLJE5iWV5jmd8kNTow68aFG"];
const BODY_CLASS = "font-secondary antialiased";

export default function AiFullStackPage() {
  return <PageRenderer html={rawHtml} title="AI-Powered Full Stack (4 Months) | Atorax" stylesheets={STYLESHEETS} bodyClass={BODY_CLASS} />;
}
