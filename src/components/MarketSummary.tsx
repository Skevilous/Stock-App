import type { Stock } from "@/types";
import Link from "next/link";

interface Props {
  stocks: Stock[];
  marketStatus: string;
  tradeDate: string;
}

export default function MarketSummary({ stocks, marketStatus, tradeDate }: Props) {
  const parsed = stocks.map((s) => ({
    ...s,
    changeNum: parseFloat(s.price_change) || 0,
    changePctNum: typeof s.change_percent === "string" ? parseFloat(s.change_percent) : s.change_percent,
    volumeNum: parseInt(s.volume.replace(/,/g, "")) || 0,
  }));

  const gainers = [...parsed]
    .filter((s) => s.changePctNum > 0)
    .sort((a, b) => b.changePctNum - a.changePctNum)
    .slice(0, 5);

  const losers = [...parsed]
    .filter((s) => s.changePctNum < 0)
    .sort((a, b) => a.changePctNum - b.changePctNum)
    .slice(0, 5);

  const mostActive = [...parsed]
    .sort((a, b) => b.volumeNum - a.volumeNum)
    .slice(0, 5);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Market Overview</h2>
        <div className="flex items-center gap-2 text-sm">
          <span
            className={`inline-block w-2 h-2 rounded-full ${
              marketStatus === "open" ? "bg-green-500" : "bg-gray-400"
            }`}
          />
          <span className="text-gray-500">
            {marketStatus === "open" ? "Market Open" : "Market Closed"} &middot; {tradeDate}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Top Gainers */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm font-semibold text-gain uppercase tracking-wide mb-3">
            Top Gainers
          </h3>
          <div className="space-y-2">
            {gainers.map((s) => (
              <Link
                key={s.symbol}
                href={`/stock/${s.symbol}`}
                className="flex items-center justify-between hover:bg-gray-50 px-2 py-1 rounded"
              >
                <div>
                  <span className="font-medium">{s.symbol}</span>
                  <span className="text-xs text-gray-500 ml-2">
                    ${s.last_traded_price || s.closing_price}
                  </span>
                </div>
                <span className="text-gain font-medium text-sm">
                  +{s.changePctNum.toFixed(2)}%
                </span>
              </Link>
            ))}
            {gainers.length === 0 && (
              <p className="text-sm text-gray-400">No gainers today</p>
            )}
          </div>
        </div>

        {/* Top Losers */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm font-semibold text-loss uppercase tracking-wide mb-3">
            Top Losers
          </h3>
          <div className="space-y-2">
            {losers.map((s) => (
              <Link
                key={s.symbol}
                href={`/stock/${s.symbol}`}
                className="flex items-center justify-between hover:bg-gray-50 px-2 py-1 rounded"
              >
                <div>
                  <span className="font-medium">{s.symbol}</span>
                  <span className="text-xs text-gray-500 ml-2">
                    ${s.last_traded_price || s.closing_price}
                  </span>
                </div>
                <span className="text-loss font-medium text-sm">
                  {s.changePctNum.toFixed(2)}%
                </span>
              </Link>
            ))}
            {losers.length === 0 && (
              <p className="text-sm text-gray-400">No losers today</p>
            )}
          </div>
        </div>

        {/* Most Active */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">
            Most Active
          </h3>
          <div className="space-y-2">
            {mostActive.map((s) => (
              <Link
                key={s.symbol}
                href={`/stock/${s.symbol}`}
                className="flex items-center justify-between hover:bg-gray-50 px-2 py-1 rounded"
              >
                <div>
                  <span className="font-medium">{s.symbol}</span>
                  <span className="text-xs text-gray-500 ml-2">
                    ${s.last_traded_price || s.closing_price}
                  </span>
                </div>
                <span className="text-gray-600 text-sm">
                  {s.volumeNum.toLocaleString()}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
