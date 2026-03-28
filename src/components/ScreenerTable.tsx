"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { ScreenerStock } from "@/types";

interface Props {
  stocks: ScreenerStock[];
  tradeDate: string;
  marketStatus: string;
}

type SortField = "symbol" | "price" | "change" | "volume" | "pe_ratio";
type SortDir = "asc" | "desc";

function parseNum(val: string | number | undefined | null): number {
  if (val == null) return 0;
  if (typeof val === "number") return val;
  return parseFloat(val.replace(/,/g, "")) || 0;
}

export default function ScreenerTable({ stocks, tradeDate, marketStatus }: Props) {
  const [sortField, setSortField] = useState<SortField>("volume");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [search, setSearch] = useState("");
  const [market, setMarket] = useState<string>("all");

  const filtered = useMemo(() => {
    let result = [...stocks];

    if (market !== "all") {
      result = result.filter((s) => s.market === market);
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.symbol.toLowerCase().includes(q) ||
          s.company_name.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      let aVal: number, bVal: number;
      switch (sortField) {
        case "symbol":
          return sortDir === "asc"
            ? a.symbol.localeCompare(b.symbol)
            : b.symbol.localeCompare(a.symbol);
        case "price":
          aVal = parseNum(a.last_traded_price || a.closing_price);
          bVal = parseNum(b.last_traded_price || b.closing_price);
          break;
        case "change":
          aVal = parseNum(a.change_percent);
          bVal = parseNum(b.change_percent);
          break;
        case "volume":
          aVal = parseNum(a.volume);
          bVal = parseNum(b.volume);
          break;
        case "pe_ratio":
          aVal = a.pe_ratio ?? 9999;
          bVal = b.pe_ratio ?? 9999;
          break;
        default:
          return 0;
      }
      return sortDir === "asc" ? aVal - bVal : bVal - aVal;
    });

    return result;
  }, [stocks, sortField, sortDir, search, market]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const SortHeader = ({ field, label }: { field: SortField; label: string }) => (
    <th
      className="px-4 py-3 font-medium text-gray-600 cursor-pointer hover:text-gray-900 select-none"
      onClick={() => toggleSort(field)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {sortField === field && (
          <span className="text-xs">{sortDir === "asc" ? "\u25B2" : "\u25BC"}</span>
        )}
      </span>
    </th>
  );

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search symbol or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-jse-green focus:border-transparent outline-none"
        />
        <select
          value={market}
          onChange={(e) => setMarket(e.target.value)}
          className="px-4 py-2 border rounded-lg text-sm bg-white"
        >
          <option value="all">All Markets</option>
          <option value="main">Main Market</option>
          <option value="junior">Junior Market</option>
        </select>
      </div>

      {/* Info bar */}
      <div className="flex items-center justify-between mb-2 text-sm text-gray-500">
        <span>{filtered.length} stocks</span>
        <span>
          {marketStatus === "open" ? "Market Open" : "Market Closed"} &middot; {tradeDate}
        </span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <SortHeader field="symbol" label="Symbol" />
                <th className="text-left px-4 py-3 font-medium text-gray-600">Company</th>
                <SortHeader field="price" label="Price" />
                <SortHeader field="change" label="Change %" />
                <SortHeader field="volume" label="Volume" />
                <SortHeader field="pe_ratio" label="P/E" />
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((s) => {
                const changePct = parseNum(s.change_percent);
                const price = s.last_traded_price || s.closing_price;

                return (
                  <tr key={s.symbol} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <Link
                        href={`/stock/${s.symbol}`}
                        className="font-medium text-jse-green hover:underline"
                      >
                        {s.symbol}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-600 max-w-[200px] truncate">
                      {s.company_name}
                    </td>
                    <td className="px-4 py-3 text-right font-mono">${price}</td>
                    <td
                      className={`px-4 py-3 text-right font-mono ${
                        changePct > 0
                          ? "text-gain"
                          : changePct < 0
                          ? "text-loss"
                          : "text-gray-500"
                      }`}
                    >
                      {changePct > 0 ? "+" : ""}
                      {changePct.toFixed(2)}%
                    </td>
                    <td className="px-4 py-3 text-right">
                      {parseNum(s.volume).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {s.pe_ratio != null ? s.pe_ratio.toFixed(1) : "—"}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                    No stocks match your filters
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
