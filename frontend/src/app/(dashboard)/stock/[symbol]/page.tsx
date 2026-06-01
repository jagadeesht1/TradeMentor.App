import { StockDetailClient } from './StockDetailClient';

const STATIC_SYMBOLS = ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'NVDA', 'AMZN', 'META', 'NFLX'];

export function generateStaticParams() {
  return STATIC_SYMBOLS.map((symbol) => ({ symbol: symbol.toLowerCase() }));
}

export default function StockDetailPage({ params }: { params: { symbol: string } }) {
  return <StockDetailClient symbol={params.symbol} />;
}
