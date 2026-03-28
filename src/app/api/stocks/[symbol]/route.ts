import { NextResponse } from "next/server";
import { getStock, getStockDividends } from "@/lib/api";

export async function GET(
  _request: Request,
  { params }: { params: { symbol: string } }
) {
  try {
    const [stockDetail, dividendData] = await Promise.all([
      getStock(params.symbol),
      getStockDividends(params.symbol).catch(() => ({ symbol: params.symbol, dividends: [] })),
    ]);

    return NextResponse.json({
      ...stockDetail,
      dividends: dividendData.dividends,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch stock";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
