import { getStocks, getUpcomingDividends } from "@/lib/api";
import MarketSummary from "@/components/MarketSummary";
import UpcomingDividends from "@/components/UpcomingDividends";

export default async function DashboardPage() {
  let stocksData = null;
  let dividendsData = null;
  let error = null;

  try {
    [stocksData, dividendsData] = await Promise.all([
      getStocks(),
      getUpcomingDividends().catch(() => ({ total: 0, dividends: [] })),
    ]);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load data";
  }

  if (error || !stocksData) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-700 mb-2">
          Unable to load market data
        </h1>
        <p className="text-gray-500">{error || "Please try again later."}</p>
      </div>
    );
  }

  return (
    <div>
      <MarketSummary
        stocks={stocksData.stocks}
        marketStatus={stocksData.market_status}
        tradeDate={stocksData.trade_date}
      />
      <UpcomingDividends dividends={dividendsData?.dividends || []} />
    </div>
  );
}
