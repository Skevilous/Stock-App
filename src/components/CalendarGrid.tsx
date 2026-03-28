"use client";

import type { CalendarEvent } from "@/types";
import { formatCurrency } from "@/lib/format";

interface Props {
  year: number;
  month: number; // 0-indexed
  events: CalendarEvent[];
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarGrid({ year, month, events }: Props) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month;

  // Build map of date -> events
  const eventMap = new Map<number, CalendarEvent[]>();
  events.forEach((e) => {
    const d = new Date(e.date + "T00:00:00");
    if (d.getFullYear() === year && d.getMonth() === month) {
      const day = d.getDate();
      if (!eventMap.has(day)) eventMap.set(day, []);
      eventMap.get(day)!.push(e);
    }
  });

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div>
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-t-lg overflow-hidden">
        {DAY_NAMES.map((name) => (
          <div
            key={name}
            className="bg-gray-50 px-2 py-2 text-center text-xs font-medium text-gray-500 uppercase"
          >
            {name}
          </div>
        ))}
      </div>

      {/* Calendar cells */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-b-lg overflow-hidden">
        {cells.map((day, i) => {
          const dayEvents = day ? eventMap.get(day) || [] : [];
          const isToday = isCurrentMonth && day === today.getDate();

          return (
            <div
              key={i}
              className={`bg-white min-h-[80px] sm:min-h-[100px] p-1 sm:p-2 ${
                day ? "" : "bg-gray-50"
              }`}
            >
              {day && (
                <>
                  <span
                    className={`text-sm font-medium ${
                      isToday
                        ? "bg-jse-green text-white w-6 h-6 rounded-full inline-flex items-center justify-center"
                        : "text-gray-700"
                    }`}
                  >
                    {day}
                  </span>
                  <div className="mt-1 space-y-0.5">
                    {dayEvents.slice(0, 3).map((e, idx) => (
                      <div
                        key={`${e.symbol}-${e.type}-${idx}`}
                        className={`text-xs px-1.5 py-0.5 rounded truncate ${
                          e.type === "ex-dividend"
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : "bg-blue-50 text-blue-700 border border-blue-200"
                        }`}
                        title={`${e.symbol} - ${e.type}: ${formatCurrency(e.amount, e.currency)}`}
                      >
                        {e.symbol}
                        <span className="hidden sm:inline"> {formatCurrency(e.amount, e.currency)}</span>
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-gray-400 px-1">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
