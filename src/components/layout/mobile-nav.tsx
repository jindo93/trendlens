"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Flame,
  Search,
  Sparkles,
  CalendarDays,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const mobileNavItems = [
  { href: "/trends", label: "트렌드", icon: Flame },
  { href: "/benchmark", label: "벤치마크", icon: Search },
  { href: "/reframe", label: "리프레임", icon: Sparkles, highlight: true },
  { href: "/calendar", label: "캘린더", icon: CalendarDays },
  { href: "/performance", label: "성과", icon: BarChart3 },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
      <div className="flex items-center justify-around">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-2 py-2 text-xs transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground",
                item.highlight && !isActive && "text-primary/70"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full",
                  item.highlight && isActive && "bg-primary text-primary-foreground",
                  item.highlight && !isActive && "bg-primary/10"
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
