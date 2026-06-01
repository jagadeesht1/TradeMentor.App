const SYMBOLS = ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'NVDA', 'AMZN', 'META', 'RELIANCE', 'TCS', 'INFY'];

export function generateStaticParams() {
  return SYMBOLS.map((symbol) => ({ symbol }));
}

export default function StockSymbolLayout({ children }: { children: React.ReactNode }) {
  return children;
}
