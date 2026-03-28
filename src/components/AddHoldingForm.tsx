"use client";

import { useState } from "react";
import { addHolding } from "@/lib/portfolio";
import type { PortfolioHolding } from "@/types";

interface Props {
  onAdd: (holding: PortfolioHolding) => void;
}

export default function AddHoldingForm({ onAdd }: Props) {
  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const sym = symbol.trim().toUpperCase();
    const sharesNum = parseFloat(shares);
    const priceNum = parseFloat(buyPrice);

    if (!sym) {
      setError("Symbol is required");
      return;
    }
    if (!sharesNum || sharesNum <= 0) {
      setError("Shares must be greater than 0");
      return;
    }
    if (!priceNum || priceNum <= 0) {
      setError("Buy price must be greater than 0");
      return;
    }

    const holding: PortfolioHolding = {
      symbol: sym,
      shares: sharesNum,
      buyPrice: priceNum,
      dateAdded: new Date().toISOString().split("T")[0],
    };

    addHolding(holding);
    onAdd(holding);
    setSymbol("");
    setShares("");
    setBuyPrice("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4">
      <h3 className="font-semibold mb-3">Add Holding</h3>
      {error && (
        <div className="mb-3 px-3 py-2 bg-red-50 text-red-600 text-sm rounded">
          {error}
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label className="text-xs text-gray-500 block mb-1">Symbol</label>
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            placeholder="e.g. NCBFG"
            className="w-full px-3 py-2 border rounded-md text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Shares</label>
          <input
            type="number"
            min="1"
            value={shares}
            onChange={(e) => setShares(e.target.value)}
            placeholder="100"
            className="w-full px-3 py-2 border rounded-md text-sm"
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
            placeholder="42.50"
            className="w-full px-3 py-2 border rounded-md text-sm"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="px-6 py-2 bg-jse-green text-white rounded-md text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </form>
  );
}
