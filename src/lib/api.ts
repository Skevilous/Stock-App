import type {
  StocksResponse,
  StockDetail,
  PERatiosResponse,
  DividendsResponse,
  StockDividendsResponse,
} from "@/types";

const PUBLIC_BASE = "https://stacksja.com/api/v1/public";
const BASE = "https://stacksja.com/api/v1";

async function fetchFromAPI<T>(
  path: string,
  base: "public" | "base" = "public"
): Promise<T> {
  const apiKey = process.env.STACKSJA_API_KEY;
  if (!apiKey) {
    throw new Error("STACKSJA_API_KEY is not configured");
  }

  const url = `${base === "public" ? PUBLIC_BASE : BASE}${path}`;
  const res = await fetch(url, {
    headers: { "X-API-Key": apiKey },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(error.detail || `API error: ${res.status}`);
  }

  return res.json();
}

export async function getStocks(market?: string): Promise<StocksResponse> {
  const params = market ? `?market=${market}` : "";
  return fetchFromAPI<StocksResponse>(`/stocks${params}`);
}

export async function getStock(symbol: string): Promise<StockDetail> {
  return fetchFromAPI<StockDetail>(`/stock/${encodeURIComponent(symbol)}`);
}

export async function getPERatios(): Promise<PERatiosResponse> {
  return fetchFromAPI<PERatiosResponse>("/pe-ratios");
}

export async function getUpcomingDividends(): Promise<DividendsResponse> {
  return fetchFromAPI<DividendsResponse>("/dividends?upcoming=true", "base");
}

export async function getDividendCalendar(
  startDate: string,
  endDate: string
): Promise<DividendsResponse> {
  return fetchFromAPI<DividendsResponse>(
    `/dividends/calendar?start_date=${startDate}&end_date=${endDate}`,
    "base"
  );
}

export async function getStockDividends(
  symbol: string,
  limit?: number
): Promise<StockDividendsResponse> {
  const params = limit ? `?limit=${limit}` : "";
  return fetchFromAPI<StockDividendsResponse>(
    `/stocks/${encodeURIComponent(symbol)}/dividends${params}`,
    "base"
  );
}
