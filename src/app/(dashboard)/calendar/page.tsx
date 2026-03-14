"use client";

import { useState, useEffect, useCallback } from "react";
import { format, addWeeks, subWeeks, addMonths, subMonths } from "date-fns";
import { ko } from "date-fns/locale";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { WeekView } from "@/components/calendar/week-view";
import { MonthView } from "@/components/calendar/month-view";
import { AddEntryDialog } from "@/components/calendar/add-entry-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { CalendarDays, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { toast } from "sonner";
import type { CalendarEntry } from "@/lib/types";

export default function CalendarPage() {
  const supabase = createClient();
  const [entries, setEntries] = useState<CalendarEntry[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<string>("week");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");

  const fetchEntries = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("calendar_entries")
      .select("*")
      .eq("user_id", user.id)
      .order("scheduled_date", { ascending: true });

    setEntries((data as CalendarEntry[]) || []);
  }, [supabase]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const handleAddEntry = async (data: {
    title: string;
    platform: string;
    scheduled_date: string;
    scheduled_time: string | null;
    notes: string;
  }) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from("calendar_entries").insert({
      user_id: user.id,
      ...data,
    });

    if (error) {
      toast.error("일정 추가에 실패했습니다.");
    } else {
      toast.success("일정이 추가되었습니다.");
      fetchEntries();
    }
  };

  const handlePrev = () => {
    if (viewMode === "week") {
      setCurrentDate((d) => subWeeks(d, 1));
    } else {
      setCurrentDate((d) => subMonths(d, 1));
    }
  };

  const handleNext = () => {
    if (viewMode === "week") {
      setCurrentDate((d) => addWeeks(d, 1));
    } else {
      setCurrentDate((d) => addMonths(d, 1));
    }
  };

  const openAddDialog = (date?: string) => {
    setSelectedDate(date || format(new Date(), "yyyy-MM-dd"));
    setDialogOpen(true);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">콘텐츠 캘린더</h1>
          <p className="text-muted-foreground mt-1">
            콘텐츠 일정을 관리하세요
          </p>
        </div>
        <Button onClick={() => openAddDialog()} className="gap-2">
          <Plus className="h-4 w-4" />
          일정 추가
        </Button>
      </div>

      {/* 네비게이션 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handlePrev}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[120px] text-center">
            {format(currentDate, "yyyy년 M월", { locale: ko })}
          </span>
          <Button variant="outline" size="icon" onClick={handleNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentDate(new Date())}
          >
            오늘
          </Button>
        </div>
        <ToggleGroup
          value={[viewMode]}
          onValueChange={(v) => {
            const val = v[v.length - 1];
            if (val) setViewMode(val);
          }}
          size="sm"
        >
          <ToggleGroupItem value="week">주간</ToggleGroupItem>
          <ToggleGroupItem value="month">월간</ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* 캘린더 뷰 */}
      {viewMode === "week" ? (
        <WeekView
          currentDate={currentDate}
          entries={entries}
          onAddEntry={openAddDialog}
          onClickEntry={(entry) => {
            toast.info(`${entry.title} — 상태: ${entry.status}`);
          }}
        />
      ) : (
        <MonthView
          currentDate={currentDate}
          entries={entries}
          onClickDate={openAddDialog}
        />
      )}

      {entries.length === 0 && (
        <EmptyState
          icon={<CalendarDays className="h-12 w-12" />}
          title="아직 예정된 콘텐츠가 없어요"
          description="아이디어를 캘린더에 추가하여 콘텐츠 일정을 관리하세요."
        />
      )}

      <AddEntryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultDate={selectedDate}
        onAdd={handleAddEntry}
      />
    </div>
  );
}
