// --- API response types (matching StacksJA API) ---

export interface Stock {
  symbol: string;
  company_name: string;
  market: string;
  trade_date: string;
  closing_price: string;
  last_traded_price: string;
  price_change: string;
  change_percent: string | number;
  volume: string;
}

export interface StockDetail extends Stock {
  closing_bid?: string;
  closing_ask?: string;
  todays_range?: string;
  week_range_52?: string;
  total_prev_yr_div?: string;
  total_current_yr_div?: string;
  market_status?: string;
  data_type?: string;
  last_updated?: string;
  price_label?: string;
}

export interface PERatio {
  symbol: string;
  company_name: string;
  pe_ratio: number;
  ttm_eps: number;
  shares_outstanding: number;
}

export interface Dividend {
  id: number;
  symbol: string;
  company_name?: string;
  amount_per_share: number;
  currency: string;
  dividend_type: "interim" | "final" | "special";
  declaration_date: string;
  record_date: string;
  ex_dividend_date: string;
  payment_date: string;
  notes?: string;
  source_url?: string;
}

export interface StocksResponse {
  trade_date: string;
  count: number;
  market_status: string;
  data_type: string;
  price_label: string;
  stocks: Stock[];
}

export interface DividendsResponse {
  total: number;
  dividends: Dividend[];
}

export interface PERatiosResponse {
  count: number;
  pe_ratios: PERatio[];
}

export interface StockDividendsResponse {
  symbol: string;
  dividends: Dividend[];
}

// --- Client-side types ---

export interface PortfolioHolding {
  symbol: string;
  shares: number;
  buyPrice: number;
  dateAdded: string;
}

export interface CalendarEvent {
  symbol: string;
  date: string;
  type: "ex-dividend" | "payment";
  amount: number;
  currency: string;
  company_name?: string;
}

// --- Enriched types for UI ---

export interface ScreenerStock extends Stock {
  pe_ratio?: number | null;
  ttm_eps?: number | null;
  dividend_yield?: number | null;
}
