import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ExecutiveSummaryCard() {
  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-xl text-slate-950 dark:text-white">Executive Summary</CardTitle>
          <Badge className="rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-100 dark:hover:bg-emerald-500/15">
            Ready
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
        <p>
          Coverage remains workable but fragile. Biggest exposure is warehouse
          shift overlap between 10:00 and 12:00, with route recovery dependent
          on two delayed drivers.
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            ["Action", "Call standby pool for dock lead and two pickers."],
            ["Escalate", "Route 17 and Zone C incident to command lead."],
            ["Monitor", "Re-score every 15 minutes until coverage clears 94%."],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                {label}
              </p>
              <p className="mt-3 text-slate-950 dark:text-white">{value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
