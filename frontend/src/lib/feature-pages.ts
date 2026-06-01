import type { FeatureScreenConfig } from '@/components/shared/FeatureScreen';

const base = (
  title: string,
  description: string,
  sections: FeatureScreenConfig['sections'],
  metrics?: FeatureScreenConfig['metrics']
): FeatureScreenConfig => ({
  title,
  description,
  metrics,
  sections,
  actions: [{ label: 'Open Dashboard', href: '/dashboard' }],
});

export const featurePages: Record<string, FeatureScreenConfig> = {
  alerts: base('Price Alerts', 'Custom alerts for price, volume, and technical triggers', [
    { title: 'Smart triggers', body: 'Set alerts on price crosses, RSI zones, and MACD crossovers.' },
    { title: 'Delivery channels', body: 'In-app and email notifications; push-ready on mobile.' },
  ], [
    { label: 'Active alerts', value: '12' },
    { label: 'Triggered today', value: '3' },
  ]),
  journal: base('Trade Journal', 'Document entries and lessons for every trade', [
    { title: 'Structured entries', body: 'Log thesis, entry/exit, and post-trade review.' },
    { title: 'Performance tags', body: 'Tag setups to see which strategies work.' },
  ]),
  backtesting: base('Strategy Backtesting', 'Test rules on historical data', [
    { title: 'Rule builder', body: 'Combine RSI, MACD, and moving-average rules.' },
    { title: 'Reports', body: 'Win rate, drawdown, and equity curve summaries.' },
  ]),
  compare: base('Stock Comparison', 'Side-by-side fundamentals and technicals', [
    { title: 'Multi-symbol view', body: 'Compare up to four symbols.' },
    { title: 'Export ready', body: 'Download tables for research.' },
  ]),
  'compare-stocks': base('Stock Comparison', 'Side-by-side fundamentals and technicals', [
    { title: 'Multi-symbol view', body: 'Compare up to four symbols.' },
  ]),
  calendar: base('Economic Calendar', 'Macro events that move markets', [
    { title: 'Global events', body: 'CPI, FOMC, earnings, and holidays.' },
    { title: 'Impact filters', body: 'Filter by high/medium/low impact.' },
  ]),
  earnings: base('Earnings Hub', 'Earnings intelligence', [
    { title: 'Calendar', body: 'Report dates and consensus EPS.' },
    { title: 'Volatility', body: 'Implied move estimates around earnings.' },
  ]),
  dividends: base('Dividend Tracker', 'Income and ex-dividend schedules', [
    { title: 'Yield dashboard', body: 'Portfolio yield and upcoming payouts.' },
    { title: 'Ex-date alerts', body: 'Reminders before ex-dividend dates.' },
  ]),
  sectors: base('Sector Analysis', 'Rotation by sector', [
    { title: 'Heat rankings', body: 'Leaders and laggards over 1D–1M.' },
    { title: 'Drill-down', body: 'Jump into screener presets.' },
  ]),
  indices: base('Market Indices', 'Index monitoring', [
    { title: 'Index board', body: 'Nifty, Sensex, S&P 500, Nasdaq.' },
    { title: 'Correlation', body: 'Portfolio beta vs. indices.' },
  ]),
  crypto: base('Crypto Markets', 'Digital asset snapshot', [
    { title: 'Major pairs', body: 'BTC, ETH, and alt metrics.' },
    { title: 'Risk note', body: 'Monitoring only—not execution.' },
  ]),
  forex: base('Forex Desk', 'Currency pair overview', [
    { title: 'FX matrix', body: 'USD/INR, EUR/USD, and crosses.' },
    { title: 'Macro link', body: 'Pair events with calendar releases.' },
  ]),
  ipo: base('IPO Tracker', 'Upcoming and recent IPOs', [
    { title: 'Pipeline', body: 'Filed, priced, and listed IPOs.' },
    { title: 'First-day stats', body: 'Historical day-one performance.' },
  ]),
  education: base('Trading Academy', 'Guided lessons', [
    { title: 'Learning paths', body: 'Beginner to advanced modules.' },
    { title: 'Quizzes', body: 'Reinforce risk and position sizing.' },
  ]),
  glossary: base('Market Glossary', 'Trading terms defined', [
    { title: 'A–Z index', body: 'RSI, MACD, VWAP, and more.' },
    { title: 'Quick search', body: 'Browser search to find terms.' },
  ]),
  integrations: base('Integrations', 'Brokers and data feeds', [
    { title: 'Broker ready', body: 'API keys for major broker flows.' },
    { title: 'OpenAI', body: 'Server key enables live AI.' },
  ]),
  billing: base('Billing History', 'Invoices and payments', [
    { title: 'Ledger', body: 'Past PRO and ENTERPRISE charges.' },
    { title: 'Upgrade', body: 'Manage plans on Subscription.' },
  ]),
  'paper-trading': base('Paper Trading', 'Virtual capital practice', [
    { title: 'Virtual portfolio', body: '$100,000 starting balance.' },
    { title: 'Reset', body: 'Clear paper positions in Settings.' },
  ]),
  'tax-report': base('Tax Reports', 'Realized gains summaries', [
    { title: 'Realized P&L', body: 'Short- and long-term breakdowns.' },
    { title: 'Exports', body: 'CSV for accountants—not tax advice.' },
  ]),
  'api-docs': base('API Documentation', 'Integrate TradeMentor', [
    { title: 'REST + WebSocket', body: 'JWT REST and /ws quotes.' },
    { title: 'Enterprise', body: 'OpenAPI and higher limits.' },
  ]),
  security: base('Security Center', 'Account protection', [
    { title: 'Sessions', body: 'Review and revoke devices.' },
    { title: 'Best practices', body: 'Strong passwords and 2FA.' },
  ]),
  referrals: base('Referral Program', 'Invite and earn credits', [
    { title: 'Your link', body: 'Track signups and rewards.' },
    { title: 'Rewards', body: 'Credits when referrals go Pro.' },
  ]),
  contact: base('Contact Us', 'Reach our team', [
    { title: 'Support', body: 'support@tradementor.app' },
    { title: 'Enterprise', body: 'enterprise@tradementor.app' },
  ]),
  pricing: base('Pricing Plans', 'Choose your tier', [
    { title: 'Free', body: 'Dashboard, watchlist, demo data.' },
    { title: 'Pro', body: 'Real-time quotes and AI.' },
    { title: 'Enterprise', body: 'Admin and priority support.' },
  ]),
  features: base('Platform Features', 'What is included', [
    { title: 'Trading core', body: 'Portfolio, orders, screener, heatmap.' },
    { title: 'AI layer', body: 'Chatbot and recommendations.' },
  ]),
  status: base('System Status', 'Platform health', [
    { title: 'API', body: 'Health at /api/health.' },
    { title: 'WebSocket', body: 'Live stream when keys configured.' },
  ]),
  disclaimer: base('Risk Disclaimer', 'Legal information', [
    { title: 'Not advice', body: 'Education and tools only.' },
    { title: 'Risk', body: 'You can lose capital.' },
  ]),
  cookies: base('Cookie Policy', 'Cookies and storage', [
    { title: 'Essential', body: 'Auth tokens for sign-in.' },
    { title: 'Analytics', body: 'Optional usage metrics.' },
  ]),
};

export function getFeaturePage(key: string): FeatureScreenConfig {
  return featurePages[key] ?? base('TradeMentor', 'Professional trading workspace', [
    { title: 'Explore', body: 'Use the sidebar to navigate all modules.' },
  ]);
}
