import { Badge } from "@/components/ui/badge";
import { VALUE_TYPES } from "@/lib/constants";
import type { ValueType } from "@/lib/types";
import { cn } from "@/lib/utils";

const colorMap: Record<ValueType, string> = {
  interest: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
  utility: "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300 dark:border-green-800",
  entertainment: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
  inspiration: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800",
};

export function ValueTypeBadge({
  type,
  className,
}: {
  type: ValueType;
  className?: string;
}) {
  const config = VALUE_TYPES.find((v) => v.value === type);
  if (!config) return null;

  return (
    <Badge
      variant="outline"
      className={cn(colorMap[type], className)}
    >
      {config.emoji} {config.label}
    </Badge>
  );
}
