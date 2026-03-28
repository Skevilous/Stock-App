import { NextRequest, NextResponse } from "next/server";
import { getStocks, getPERatios } from "@/lib/api";
import type { ScreenerStock } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const market = request.nextUrl.searchParams.get("market") || undefined;

    const [stocksData, peData] = await Promise.all([
      getStocks(market),
      getPERatios(),
    ]);

    const peMap = new Map(
      peData.pe_ratios.map((p) => [p.symbol, p])
    );

    const enriched: ScreenerStock[] = stocksData.stocks.map((stock) => {
      const pe = peMap.get(stock.symbol);
      const price = parseFloat(stock.last_traded_price || stock.closing_price);
      const eps = pe?.ttm_eps;
      const dividendYield = eps && pe?.pe_ratio
        ? null // We'll compute from dividend data if available
        : null;

      return {
        ...stock,
        pe_ratio: pe?.pe_ratio ?? null,
        ttm_eps: pe?.ttm_eps ?? null,
        dividend_yield: dividendYield,
      };
    });

    return NextResponse.json({
      trade_date: stocksData.trade_date,
      count: enriched.length,
      market_status: stocksData.market_status,
      stocks: enriched,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch screener data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
