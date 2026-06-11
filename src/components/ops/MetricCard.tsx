import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const toneMap = {
  blue: "text-sky-700 bg-sky-50 ring-sky-200 dark:text-sky-200 dark:bg-sky-500/15 dark:ring-sky-400/25",
  emerald: "text-emerald-700 bg-emerald-50 ring-emerald-200 dark:text-emerald-200 dark:bg-emerald-500/15 dark:ring-emerald-400/25",
  amber: "text-orange-700 bg-orange-50 ring-orange-200 dark:text-amber-200 dark:bg-amber-500/15 dark:ring-amber-400/25",
  rose: "text-red-700 bg-red-50 ring-red-200 dark:text-rose-200 dark:bg-rose-500/15 dark:ring-rose-400/25",
};

type MetricCardProps = {
  label: string;
  value: string;
  trend: string;
  tone: keyof typeof toneMap;
  icon: LucideIcon;
};

export function MetricCard({ label, value, trend, tone, icon: Icon }: MetricCardProps) {
  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</p>
            <p className="mt-3 font-mono text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">
              {value}
            </p>
          </div>
          <div className={cn("grid size-11 place-items-center rounded-lg ring-1", toneMap[tone])}>
            <Icon className="size-5" />
          </div>
        </div>
        <p className="mt-5 text-sm font-medium text-emerald-700 dark:text-emerald-300">{trend}</p>
      </CardContent>
    </Card>
  );
}
