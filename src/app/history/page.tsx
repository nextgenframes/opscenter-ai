import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { historyRuns } from "@/lib/mock-data";

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-7xl p-5 lg:p-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-950 dark:text-emerald-300">
          History
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl dark:text-white">
          Agent run archive
        </h1>
      </div>

      <Card className="mt-8 rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
        <CardHeader>
          <CardTitle className="text-xl text-slate-950 dark:text-white">Past Scenarios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-white/10">
            <div className="grid grid-cols-[1.4fr_0.6fr_0.7fr_0.7fr_0.8fr] bg-slate-50 px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:bg-slate-950/70">
              <span>Scenario</span>
              <span>Risk</span>
              <span>Outcome</span>
              <span>Owner</span>
              <span>Time</span>
            </div>
            {historyRuns.map((run) => (
              <div
                key={`${run.scenario}-${run.time}`}
                className="grid grid-cols-[1.4fr_0.6fr_0.7fr_0.7fr_0.8fr] items-center border-t border-slate-200 px-4 py-4 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300"
              >
                <span className="font-medium text-slate-950 dark:text-white">{run.scenario}</span>
                <span className="font-mono">{run.risk}</span>
                <span>
                  <Badge variant="outline" className="rounded-md border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200">
                    {run.outcome}
                  </Badge>
                </span>
                <span>{run.owner}</span>
                <span className="font-mono text-xs text-slate-500">{run.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
