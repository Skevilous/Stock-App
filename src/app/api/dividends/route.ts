import { NextRequest, NextResponse } from "next/server";
import { getUpcomingDividends, getDividendCalendar } from "@/lib/api";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const upcoming = searchParams.get("upcoming");
    const startDate = searchParams.get("start_date");
    const endDate = searchParams.get("end_date");

    if (startDate && endDate) {
      const data = await getDividendCalendar(startDate, endDate);
      return NextResponse.json(data);
    }

    if (upcoming === "true") {
      const data = await getUpcomingDividends();
      return NextResponse.json(data);
    }

    // Default to upcoming
    const data = await getUpcomingDividends();
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch dividends";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
