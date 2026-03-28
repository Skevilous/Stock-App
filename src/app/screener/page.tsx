"use client";

import { useScreener } from "@/hooks/useStocks";
import ScreenerTable from "@/components/ScreenerTable";

export default function ScreenerPage() {
  const { data, loading, error } = useScreener();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Stock Screener</h1>
        <p className="text-sm text-gray-500 mt-1">
          Browse all JSE stocks with prices, P/E ratios, and more
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="h-10 bg-gray-200 rounded-lg animate-pulse" />
          <div className="h-96 bg-gray-200 rounded-lg animate-pulse" />
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-500">Failed to load stocks: {error}</p>
        </div>
      ) : data ? (
        <ScreenerTable
          stocks={data.stocks}
          tradeDate={data.trade_date}
          marketStatus={data.market_status}
        />
      ) : null}
    </div>
  );
}
