import type { Dividend } from "@/types";
import { formatCurrency, formatDate } from "@/lib/format";

interface Props {
  dividends: Dividend[];
  symbol: string;
}

export default function DividendHistory({ dividends, symbol }: Props) {
  if (dividends.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 mt-6">
        <h2 className="text-xl font-bold mb-2">Dividend History</h2>
        <p className="text-gray-400">No dividend history available for {symbol}</p>
      </div>
    );
  }

  // Calculate annual dividend totals
  const yearTotals = new Map<number, number>();
  dividends.forEach((d) => {
    const year = new Date(d.payment_date || d.declaration_date).getFullYear();
    yearTotals.set(year, (yearTotals.get(year) || 0) + d.amount_per_share);
  });

  return (
    <div className="bg-white rounded-lg shadow p-6 mt-6">
      <h2 className="text-xl font-bold mb-4">Dividend History</h2>

      {/* Annual summary */}
      {yearTotals.size > 0 && (
        <div className="flex flex-wrap gap-3 mb-4">
          {Array.from(yearTotals.entries())
            .sort((a, b) => b[0] - a[0])
            .slice(0, 3)
            .map(([year, total]) => (
              <div
                key={year}
                className="px-3 py-2 bg-blue-50 rounded-lg text-sm"
              >
                <span className="text-gray-500">{year}:</span>{" "}
                <span className="font-medium">
                  {formatCurrency(total, dividends[0]?.currency)}
                </span>
                <span className="text-gray-400"> /share</span>
              </div>
            ))}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Type</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Amount</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Declaration</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Ex-Dividend</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Payment</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {dividends.map((d) => (
              <tr key={d.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      d.dividend_type === "final"
                        ? "bg-blue-100 text-blue-700"
                        : d.dividend_type === "special"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {d.dividend_type}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono">
                  {formatCurrency(d.amount_per_share, d.currency)}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {formatDate(d.declaration_date)}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-ex-dividend" />
                    {formatDate(d.ex_dividend_date)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-payment-date" />
                    {formatDate(d.payment_date)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
