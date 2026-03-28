import { NextRequest, NextResponse } from "next/server";
import { getStocks } from "@/lib/api";

export async function GET(request: NextRequest) {
  try {
    const market = request.nextUrl.searchParams.get("market") || undefined;
    const data = await getStocks(market);
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch stocks";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
