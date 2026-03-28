import { getStock, getStockDividends } from "@/lib/api";
import StockHeader from "@/components/StockHeader";
import DividendHistory from "@/components/DividendHistory";
import Link from "next/link";

interface Props {
  params: { symbol: string };
}

export default async function StockDetailPage({ params }: Props) {
  const { symbol } = params;

  let stock = null;
  let dividends = null;
  let error = null;

  try {
    [stock, dividends] = await Promise.all([
      getStock(symbol),
      getStockDividends(symbol).catch(() => ({ symbol, dividends: [] })),
    ]);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load stock data";
  }

  if (error || !stock) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-700 mb-2">
          Stock not found
        </h1>
        <p className="text-gray-500 mb-4">{error || `Could not find "${symbol}"`}</p>
        <Link
          href="/screener"
          className="text-jse-green hover:underline"
        >
          &larr; Back to Screener
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <Link
          href="/screener"
          className="text-sm text-gray-500 hover:text-jse-green"
        >
          &larr; Back to Screener
        </Link>
      </div>

      <StockHeader stock={stock} />
      <DividendHistory
        dividends={dividends?.dividends || []}
        symbol={stock.symbol}
      />
    </div>
  );
}
