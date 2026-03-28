"use client";

import { useState, useEffect } from "react";
import type { Stock, Dividend, StockDetail, ScreenerStock } from "@/types";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function useFetch<T>(url: string | null): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((err) => {
        if (!cancelled)
          setState({ data: null, loading: false, error: err.message });
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}

export function useStocks(market?: string) {
  const params = market ? `?market=${market}` : "";
  const result = useFetch<{ stocks: Stock[]; trade_date: string; market_status: string }>(
    `/api/stocks${params}`
  );
  return result;
}

export function useScreener(market?: string) {
  const params = market ? `?market=${market}` : "";
  return useFetch<{ stocks: ScreenerStock[]; trade_date: string; market_status: string }>(
    `/api/screener${params}`
  );
}

export function useDividends(upcoming?: boolean, startDate?: string, endDate?: string) {
  let url = "/api/dividends";
  if (startDate && endDate) {
    url += `?start_date=${startDate}&end_date=${endDate}`;
  } else if (upcoming) {
    url += "?upcoming=true";
  }
  return useFetch<{ total?: number; dividends: Dividend[] }>(url);
}

export function useStockDetail(symbol: string) {
  return useFetch<StockDetail & { dividends: Dividend[] }>(
    symbol ? `/api/stocks/${encodeURIComponent(symbol)}` : null
  );
}
