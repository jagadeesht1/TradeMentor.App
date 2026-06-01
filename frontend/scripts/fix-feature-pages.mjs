import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '../src/app');

const tpl = (slug) => `'use client';

import { FeaturePageRoute } from '@/components/shared/FeaturePageRoute';

export default function Page() {
  return <FeaturePageRoute slug="${slug}" />;
}
`;

const dash = [
  'referrals', 'security', 'api-docs', 'tax-report', 'paper-trading', 'backtesting',
  'alerts', 'compare', 'dividends', 'earnings', 'ipo', 'sectors', 'education',
  'glossary', 'calendar', 'billing', 'integrations', 'forex', 'crypto', 'indices', 'journal',
];

for (const s of dash) {
  const p = path.join(root, '(dashboard)', s, 'page.tsx');
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, tpl(s));
}

for (const s of ['cookies', 'disclaimer', 'status', 'features', 'pricing', 'contact']) {
  const p = path.join(root, s, 'page.tsx');
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, tpl(s));
}

console.log('Fixed', dash.length + 6, 'pages');
