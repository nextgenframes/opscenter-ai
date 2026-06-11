import { ShieldAlert } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function RiskScoreCard() {
  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl text-slate-950 dark:text-white">Risk Score</CardTitle>
          <div className="grid size-10 place-items-center rounded-lg bg-orange-50 text-orange-700 ring-1 ring-orange-200 dark:bg-amber-500/15 dark:text-amber-200 dark:ring-amber-400/25">
            <ShieldAlert className="size-5" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-3">
          <p className="font-mono text-6xl font-semibold text-slate-950 dark:text-white">68</p>
          <p className="pb-2 text-sm font-medium text-orange-600 dark:text-amber-200">Elevated</p>
        </div>
        <Progress value={68} className="mt-6 h-2 bg-slate-100 dark:bg-white/10" />
        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            ["Coverage", "High"],
            ["Incident", "Med"],
            ["Route", "Med"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/40">
              <p className="text-xs text-slate-500">{label}</p>
              <p className="mt-1 text-sm font-medium text-slate-950 dark:text-white">{value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
