"use client";

import { useState, useEffect, useCallback } from "react";
import { getHoldings, removeHolding } from "@/lib/portfolio";
import type { PortfolioHolding } from "@/types";
import PortfolioSummaryCard from "@/components/PortfolioSummaryCard";
import PortfolioTable, { type EnrichedHolding } from "@/components/PortfolioTable";
import AddHoldingForm from "@/components/AddHoldingForm";

export default function PortfolioPage() {
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([]);
  const [enriched, setEnriched] = useState<EnrichedHolding[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHoldings = useCallback(() => {
    setHoldings(getHoldings());
  }, []);

  useEffect(() => {
    loadHoldings();
  }, [loadHoldings]);

  // Enrich holdings with current prices and dividend data
  useEffect(() => {
    if (holdings.length === 0) {
      setEnriched([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    Promise.all(
      holdings.map(async (h) => {
        try {
          const res = await fetch(`/api/stocks/${encodeURIComponent(h.symbol)}`);
          if (!res.ok) throw new Error("Failed");
          const data = await res.json();

          const currentPrice = parseFloat(
            data.last_traded_price || data.closing_price || "0"
          );
          const marketValue = currentPrice * h.shares;
          const totalCost = h.buyPrice * h.shares;
          const gainLoss = marketValue - totalCost;
          const gainLossPct = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;

          // Estimate annual dividends from previous year div or current year
          const annualDivPerShare = parseFloat(
            data.total_prev_yr_div || data.total_current_yr_div || "0"
          );
          const expectedAnnualDiv = annualDivPerShare * h.shares;
          const yieldPct = marketValue > 0 ? (expectedAnnualDiv / marketValue) * 100 : 0;

          return {
            symbol: h.symbol,
            shares: h.shares,
            buyPrice: h.buyPrice,
            currentPrice,
            marketValue,
            gainLoss,
            gainLossPct,
            expectedAnnualDiv,
            yield: yieldPct,
          };
        } catch {
          // Fallback if API fails
          return {
            symbol: h.symbol,
            shares: h.shares,
            buyPrice: h.buyPrice,
            currentPrice: h.buyPrice,
            marketValue: h.buyPrice * h.shares,
            gainLoss: 0,
            gainLossPct: 0,
            expectedAnnualDiv: 0,
            yield: 0,
          };
        }
      })
    ).then((results) => {
      setEnriched(results);
      setLoading(false);
    });
  }, [holdings]);

  const handleRemove = (symbol: string) => {
    removeHolding(symbol);
    loadHoldings();
  };

  const handleAdd = () => {
    loadHoldings();
  };

  const totalValue = enriched.reduce((sum, h) => sum + h.marketValue, 0);
  const totalCost = enriched.reduce((sum, h) => sum + h.buyPrice * h.shares, 0);
  const totalExpectedDividends = enriched.reduce(
    (sum, h) => sum + h.expectedAnnualDiv,
    0
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Portfolio</h1>
        <p className="text-sm text-gray-500 mt-1">
          Track your JSE holdings and expected dividend income
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded-lg animate-pulse" />
        </div>
      ) : (
        <div className="space-y-6">
          <PortfolioSummaryCard
            totalValue={totalValue}
            totalCost={totalCost}
            totalExpectedDividends={totalExpectedDividends}
          />

          <AddHoldingForm onAdd={handleAdd} />

          <PortfolioTable holdings={enriched} onRemove={handleRemove} />
        </div>
      )}
    </div>
  );
}
