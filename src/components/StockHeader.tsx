"use client";

import { useState } from "react";
import type { StockDetail } from "@/types";
import { addHolding } from "@/lib/portfolio";

interface Props {
  stock: StockDetail;
}

export default function StockHeader({ stock }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [shares, setShares] = useState("");
  const [buyPrice, setBuyPrice] = useState(
    stock.last_traded_price || stock.closing_price || ""
  );
  const [added, setAdded] = useState(false);

  const price = parseFloat(stock.last_traded_price || stock.closing_price);
  const change = parseFloat(stock.price_change) || 0;
  const changePct =
    typeof stock.change_percent === "string"
      ? parseFloat(stock.change_percent)
      : stock.change_percent;
  const isPositive = change >= 0;

  const handleAdd = () => {
    if (!shares || parseFloat(shares) <= 0) return;
    addHolding({
      symbol: stock.symbol,
      shares: parseFloat(shares),
      buyPrice: parseFloat(buyPrice),
      dateAdded: new Date().toISOString().split("T")[0],
    });
    setAdded(true);
    setShowForm(false);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{stock.symbol}</h1>
            <span className="text-sm px-2 py-0.5 bg-gray-100 rounded text-gray-600">
              {stock.market}
            </span>
          </div>
          <p className="text-gray-500 mt-1">{stock.company_name}</p>
        </div>

        <div className="text-right">
          <div className="text-3xl font-bold">${price.toFixed(2)}</div>
          <div
            className={`text-lg font-medium ${
              isPositive ? "text-gain" : "text-loss"
            }`}
          >
            {isPositive ? "+" : ""}
            {change.toFixed(2)} ({isPositive ? "+" : ""}
            {changePct.toFixed(2)}%)
          </div>
          <div className="text-xs text-gray-400 mt-1">
            {stock.market_status === "open" ? "Intraday" : "Closing"} &middot;{" "}
            {stock.trade_date}
          </div>
        </div>
      </div>

      {/* Stock details grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t">
        {stock.closing_bid && (
          <div>
            <div className="text-xs text-gray-500 uppercase">Bid / Ask</div>
            <div className="font-medium">
              ${stock.closing_bid} / ${stock.closing_ask}
            </div>
          </div>
        )}
        {stock.todays_range && (
          <div>
            <div className="text-xs text-gray-500 uppercase">Today&apos;s Range</div>
            <div className="font-medium">{stock.todays_range}</div>
          </div>
        )}
        {stock.week_range_52 && (
          <div>
            <div className="text-xs text-gray-500 uppercase">52-Week Range</div>
            <div className="font-medium">{stock.week_range_52}</div>
          </div>
        )}
        <div>
          <div className="text-xs text-gray-500 uppercase">Volume</div>
          <div className="font-medium">{stock.volume}</div>
        </div>
        {stock.total_current_yr_div && (
          <div>
            <div className="text-xs text-gray-500 uppercase">Current Year Div</div>
            <div className="font-medium">${stock.total_current_yr_div}</div>
          </div>
        )}
        {stock.total_prev_yr_div && (
          <div>
            <div className="text-xs text-gray-500 uppercase">Prev Year Div</div>
            <div className="font-medium">${stock.total_prev_yr_div}</div>
          </div>
        )}
      </div>

      {/* Add to Portfolio */}
      <div className="mt-6 pt-4 border-t">
        {added && (
          <div className="mb-3 px-3 py-2 bg-green-50 text-green-700 text-sm rounded-md">
            Added {stock.symbol} to portfolio!
          </div>
        )}
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-jse-green text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
          >
            Add to Portfolio
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Shares</label>
              <input
                type="number"
                min="1"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                placeholder="100"
                className="px-3 py-2 border rounded-md text-sm w-28"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Buy Price (J$)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm w-28"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-jse-green text-white rounded-md text-sm hover:bg-emerald-700"
              >
                Add
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border rounded-md text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
