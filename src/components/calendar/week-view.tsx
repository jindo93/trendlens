"use client";

import { format, startOfWeek, addDays, isSameDay } from "date-fns";
import { ko } from "date-fns/locale";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlatformBadge } from "@/components/shared/platform-badge";
import { Plus } from "lucide-react";
import type { CalendarEntry } from "@/lib/types";
import { cn, formatTime } from "@/lib/utils";
import { CALENDAR_STATUS } from "@/lib/constants";

interface WeekViewProps {
  currentDate: Date;
  entries: CalendarEntry[];
  onAddEntry: (date: string) => void;
  onClickEntry: (entry: CalendarEntry) => void;
}

export function WeekView({
  currentDate,
  entries,
  onAddEntry,
  onClickEntry,
}: WeekViewProps) {
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
      {days.map((day) => {
        const dateStr = format(day, "yyyy-MM-dd");
        const isToday = isSameDay(day, new Date());
        const dayEntries = entries.filter(
          (e) => e.scheduled_date === dateStr
        );

        return (
          <div
            key={dateStr}
            className={cn(
              "min-h-[120px] rounded-lg border p-2",
              isToday && "border-primary bg-primary/5"
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  {format(day, "EEE", { locale: ko })}
                </p>
                <p
                  className={cn(
                    "text-sm font-medium",
                    isToday && "text-primary"
                  )}
                >
                  {format(day, "d")}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => onAddEntry(dateStr)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            <div className="space-y-1">
              {dayEntries.map((entry) => {
                const status = CALENDAR_STATUS.find(
                  (s) => s.value === entry.status
                );
                return (
                  <button
                    key={entry.id}
                    onClick={() => onClickEntry(entry)}
                    className="w-full text-left rounded p-1.5 text-xs hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-1">
                      <PlatformBadge platform={entry.platform} className="scale-75 origin-left" />
                      {status && (
                        <Badge variant="outline" className="text-[10px] px-1 py-0">
                          {status.label}
                        </Badge>
                      )}
                    </div>
                    <p className="font-medium truncate mt-0.5">
                      {entry.title}
                    </p>
                    {entry.scheduled_time && (
                      <p className="text-muted-foreground">
                        {formatTime(entry.scheduled_time)}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
