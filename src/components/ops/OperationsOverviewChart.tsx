import { ChevronDown } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function OperationsOverviewChart() {
  const coverage = "M 10 130 C 55 145, 80 105, 115 98 S 170 170, 215 120 S 270 82, 320 118 S 365 135, 405 96";
  const risk = "M 10 178 C 58 140, 95 125, 128 150 S 170 210, 220 170 S 270 145, 312 180 S 360 190, 405 158";

  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg text-slate-950 dark:text-white">Operations Overview</CardTitle>
        <button className="inline-flex h-8 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-slate-950 dark:text-slate-200">
          Today
          <ChevronDown className="size-3" />
        </button>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex justify-end gap-5 text-xs">
          <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <i className="size-2 rounded-sm bg-emerald-600" />
            Coverage %
          </span>
          <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <i className="size-2 rounded-sm bg-orange-500" />
            Risk Score
          </span>
        </div>
        <div className="relative h-64 overflow-hidden rounded-md">
          <svg viewBox="0 0 440 240" className="h-full w-full">
            {[40, 88, 136, 184].map((y) => (
              <line key={y} x1="34" x2="430" y1={y} y2={y} stroke="currentColor" className="text-slate-200 dark:text-slate-800" />
            ))}
            <path d={coverage} fill="none" stroke="#15803d" strokeWidth="3" />
            <path d={risk} fill="none" stroke="#f97316" strokeWidth="3" />
            {["12 AM", "4 AM", "8 AM", "12 PM", "4 PM", "8 PM"].map((label, index) => (
              <text key={label} x={42 + index * 72} y="224" className="fill-slate-500 text-[11px]">
                {label}
              </text>
            ))}
            {["100%", "75%", "50%", "25%", "0%"].map((label, index) => (
              <text key={label} x="0" y={44 + index * 44} className="fill-slate-500 text-[11px]">
                {label}
              </text>
            ))}
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}
