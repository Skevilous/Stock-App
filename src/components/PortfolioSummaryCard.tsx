import { formatCurrency, formatPercent } from "@/lib/format";

interface Props {
  totalValue: number;
  totalCost: number;
  totalExpectedDividends: number;
}

export default function PortfolioSummaryCard({
  totalValue,
  totalCost,
  totalExpectedDividends,
}: Props) {
  const gainLoss = totalValue - totalCost;
  const gainLossPct = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;
  const portfolioYield = totalValue > 0 ? (totalExpectedDividends / totalValue) * 100 : 0;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-xs text-gray-500 uppercase">Portfolio Value</div>
        <div className="text-2xl font-bold mt-1">{formatCurrency(totalValue)}</div>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-xs text-gray-500 uppercase">Total Gain/Loss</div>
        <div
          className={`text-2xl font-bold mt-1 ${
            gainLoss >= 0 ? "text-gain" : "text-loss"
          }`}
        >
          {formatCurrency(gainLoss)}
        </div>
        <div
          className={`text-sm ${gainLoss >= 0 ? "text-gain" : "text-loss"}`}
        >
          {formatPercent(gainLossPct)}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-xs text-gray-500 uppercase">Expected Annual Dividends</div>
        <div className="text-2xl font-bold mt-1 text-payment-date">
          {formatCurrency(totalExpectedDividends)}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-xs text-gray-500 uppercase">Dividend Yield</div>
        <div className="text-2xl font-bold mt-1">{portfolioYield.toFixed(2)}%</div>
      </div>
    </div>
  );
}
