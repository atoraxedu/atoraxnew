import React from 'react';
import PageRenderer from '../components/PageRenderer';
import rawHtml from '../data/pages/enterprise.html?raw';

const STYLESHEETS = [];
const BODY_CLASS = "font-secondary antialiased";

export default function EnterprisePage() {
  return <PageRenderer html={rawHtml} title="Atorax Enterprise" stylesheets={STYLESHEETS} bodyClass={BODY_CLASS} />;
}
