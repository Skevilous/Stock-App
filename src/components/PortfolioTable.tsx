"use client";

import Link from "next/link";
import { formatCurrency, formatPercent } from "@/lib/format";

export interface EnrichedHolding {
  symbol: string;
  shares: number;
  buyPrice: number;
  currentPrice: number;
  marketValue: number;
  gainLoss: number;
  gainLossPct: number;
  expectedAnnualDiv: number;
  yield: number;
}

interface Props {
  holdings: EnrichedHolding[];
  onRemove: (symbol: string) => void;
}

export default function PortfolioTable({ holdings, onRemove }: Props) {
  if (holdings.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center text-gray-400">
        No holdings yet. Add a stock above to get started.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Symbol</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Shares</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Buy Price</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Current</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Market Value</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Gain/Loss</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Est. Annual Div</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Yield</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {holdings.map((h) => (
              <tr key={h.symbol} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <Link
                    href={`/stock/${h.symbol}`}
                    className="font-medium text-jse-green hover:underline"
                  >
                    {h.symbol}
                  </Link>
                </td>
                <td className="px-4 py-3 text-right">{h.shares.toLocaleString()}</td>
                <td className="px-4 py-3 text-right font-mono">
                  {formatCurrency(h.buyPrice)}
                </td>
                <td className="px-4 py-3 text-right font-mono">
                  {formatCurrency(h.currentPrice)}
                </td>
                <td className="px-4 py-3 text-right font-mono">
                  {formatCurrency(h.marketValue)}
                </td>
                <td
                  className={`px-4 py-3 text-right font-mono ${
                    h.gainLoss >= 0 ? "text-gain" : "text-loss"
                  }`}
                >
                  {formatCurrency(h.gainLoss)}
                  <div className="text-xs">
                    {formatPercent(h.gainLossPct)}
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-mono text-payment-date">
                  {formatCurrency(h.expectedAnnualDiv)}
                </td>
                <td className="px-4 py-3 text-right">
                  {h.yield.toFixed(2)}%
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onRemove(h.symbol)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    title="Remove holding"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
