export default function CalendarLegend() {
  return (
    <div className="flex items-center gap-4 text-sm text-gray-600">
      <div className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded bg-red-50 border border-red-200" />
        <span>Ex-Dividend Date</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded bg-blue-50 border border-blue-200" />
        <span>Payment Date</span>
      </div>
    </div>
  );
}
