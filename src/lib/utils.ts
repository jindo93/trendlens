import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return format(new Date(date), "yyyy년 M월 d일", { locale: ko });
}

export function formatRelativeTime(date: string | Date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: ko });
}

export function formatTime(time: string | null) {
  if (!time) return "";
  const [hours, minutes] = time.split(":");
  const h = parseInt(hours);
  return `${h >= 12 ? "오후" : "오전"} ${h > 12 ? h - 12 : h}:${minutes}`;
}

export function stripCitations(text: string): string {
  return text.replace(/<\/?cite[^>]*>/g, "");
}

export function extractJSON<T>(text: string): T | null {
  // Strip Claude web search citation tags before parsing
  const cleaned = stripCitations(text);
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const jsonMatch = cleaned.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[1]) as T;
      } catch {
        return null;
      }
    }

    const objectMatch = cleaned.match(/\{[\s\S]*\}/);
    if (objectMatch) {
      try {
        return JSON.parse(objectMatch[0]) as T;
      } catch {
        return null;
      }
    }

    return null;
  }
}
