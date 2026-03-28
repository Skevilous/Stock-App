import type { PortfolioHolding } from "@/types";

const STORAGE_KEY = "jse-portfolio";

export function getHoldings(): PortfolioHolding[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addHolding(holding: PortfolioHolding): void {
  const holdings = getHoldings();
  const existing = holdings.findIndex((h) => h.symbol === holding.symbol);
  if (existing >= 0) {
    holdings[existing] = holding;
  } else {
    holdings.push(holding);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(holdings));
}

export function removeHolding(symbol: string): void {
  const holdings = getHoldings().filter((h) => h.symbol !== symbol);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(holdings));
}

export function updateHolding(
  symbol: string,
  updates: Partial<PortfolioHolding>
): void {
  const holdings = getHoldings();
  const index = holdings.findIndex((h) => h.symbol === symbol);
  if (index >= 0) {
    holdings[index] = { ...holdings[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(holdings));
  }
}
