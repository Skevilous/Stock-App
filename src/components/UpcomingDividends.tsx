import type { Dividend } from "@/types";
import Link from "next/link";
import { formatCurrency, formatDate } from "@/lib/format";

interface Props {
  dividends: Dividend[];
}

export default function UpcomingDividends({ dividends }: Props) {
  const upcoming = dividends.slice(0, 10);

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Upcoming Dividends</h2>
        <Link
          href="/calendar"
          className="text-sm text-jse-green hover:underline"
        >
          View Calendar &rarr;
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Symbol</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Type</th>
                <th className="text-right px-4 py-3 font-medium text-gray-600">Amount</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Ex-Dividend</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {upcoming.map((d) => (
                <tr key={d.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <Link
                      href={`/stock/${d.symbol}`}
                      className="font-medium text-jse-green hover:underline"
                    >
                      {d.symbol}
                    </Link>
                  </td>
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
              {upcoming.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                    No upcoming dividends found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
