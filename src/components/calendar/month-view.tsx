"use client";

import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameDay,
  isSameMonth,
} from "date-fns";
import { ko } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import type { CalendarEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MonthViewProps {
  currentDate: Date;
  entries: CalendarEntry[];
  onClickDate: (date: string) => void;
}

export function MonthView({ currentDate, entries, onClickDate }: MonthViewProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days: Date[] = [];
  let day = calStart;
  while (day <= calEnd) {
    days.push(day);
    day = addDays(day, 1);
  }

  const weekDays = ["월", "화", "수", "목", "금", "토", "일"];

  return (
    <div>
      <div className="grid grid-cols-7 gap-px mb-1">
        {weekDays.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium text-muted-foreground py-2"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-px">
        {days.map((d) => {
          const dateStr = format(d, "yyyy-MM-dd");
          const isToday = isSameDay(d, new Date());
          const isCurrentMonth = isSameMonth(d, currentDate);
          const dayEntries = entries.filter(
            (e) => e.scheduled_date === dateStr
          );

          return (
            <button
              key={dateStr}
              onClick={() => onClickDate(dateStr)}
              className={cn(
                "min-h-[80px] rounded p-1.5 text-left transition-colors hover:bg-accent",
                !isCurrentMonth && "opacity-40"
              )}
            >
              <p
                className={cn(
                  "text-xs font-medium",
                  isToday &&
                    "flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
                )}
              >
                {format(d, "d")}
              </p>
              {dayEntries.length > 0 && (
                <Badge
                  variant="secondary"
                  className="mt-1 text-[10px] px-1 py-0"
                >
                  {dayEntries.length}개
                </Badge>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
