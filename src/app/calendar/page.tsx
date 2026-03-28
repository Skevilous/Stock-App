"use client";

import { useState, useMemo } from "react";
import { useDividends } from "@/hooks/useStocks";
import CalendarGrid from "@/components/CalendarGrid";
import CalendarLegend from "@/components/CalendarLegend";
import type { CalendarEvent } from "@/types";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function CalendarPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  // Build date range for the current month
  const startDate = `${year}-${String(month + 1).padStart(2, "0")}-01`;
  const lastDay = new Date(year, month + 1, 0).getDate();
  const endDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;

  const { data, loading, error } = useDividends(false, startDate, endDate);

  // Convert dividends to calendar events
  const events: CalendarEvent[] = useMemo(() => {
    if (!data?.dividends) return [];
    const result: CalendarEvent[] = [];
    data.dividends.forEach((d) => {
      if (d.ex_dividend_date) {
        result.push({
          symbol: d.symbol,
          date: d.ex_dividend_date,
          type: "ex-dividend",
          amount: d.amount_per_share,
          currency: d.currency,
        });
      }
      if (d.payment_date) {
        result.push({
          symbol: d.symbol,
          date: d.payment_date,
          type: "payment",
          amount: d.amount_per_share,
          currency: d.currency,
        });
      }
    });
    return result;
  }, [data]);

  const goToPrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const goToNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const goToToday = () => {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dividend Calendar</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track ex-dividend and payment dates for JSE stocks
          </p>
        </div>
        <CalendarLegend />
      </div>

      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goToPrevMonth}
          className="px-3 py-1.5 text-sm bg-white border rounded-md hover:bg-gray-50"
        >
          &larr; Prev
        </button>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">
            {MONTH_NAMES[month]} {year}
          </h2>
          <button
            onClick={goToToday}
            className="px-2 py-1 text-xs bg-jse-green text-white rounded hover:bg-emerald-700"
          >
            Today
          </button>
        </div>
        <button
          onClick={goToNextMonth}
          className="px-3 py-1.5 text-sm bg-white border rounded-md hover:bg-gray-50"
        >
          Next &rarr;
        </button>
      </div>

      {/* Calendar */}
      {loading ? (
        <div className="h-96 bg-gray-100 rounded-lg animate-pulse flex items-center justify-center text-gray-400">
          Loading dividends...
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-500">
          Failed to load dividends: {error}
        </div>
      ) : (
        <CalendarGrid year={year} month={month} events={events} />
      )}

      {/* Summary below calendar */}
      {data?.dividends && data.dividends.length > 0 && (
        <div className="mt-6 bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold mb-3">
            Dividends this month ({data.dividends.length})
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left px-3 py-2 text-gray-600">Symbol</th>
                  <th className="text-right px-3 py-2 text-gray-600">Amount</th>
                  <th className="text-left px-3 py-2 text-gray-600">Type</th>
                  <th className="text-left px-3 py-2 text-gray-600">Ex-Date</th>
                  <th className="text-left px-3 py-2 text-gray-600">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.dividends.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50">
                    <td className="px-3 py-2 font-medium">{d.symbol}</td>
                    <td className="px-3 py-2 text-right font-mono">
                      {d.currency === "USD" ? "US$" : "J$"}
                      {d.amount_per_share}
                    </td>
                    <td className="px-3 py-2 capitalize">{d.dividend_type}</td>
                    <td className="px-3 py-2">{d.ex_dividend_date || "—"}</td>
                    <td className="px-3 py-2">{d.payment_date || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
