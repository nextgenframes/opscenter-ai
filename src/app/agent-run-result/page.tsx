import { AgentCollaborationFlow } from "@/components/ops/AgentCollaborationFlow";
import { ExecutiveSummaryCard } from "@/components/ops/ExecutiveSummaryCard";
import { RiskScoreCard } from "@/components/ops/RiskScoreCard";
import { RunResultSummary } from "@/components/ops/RunResultSummary";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Send } from "lucide-react";

export default function AgentRunResultPage() {
  return (
    <div className="mx-auto max-w-7xl p-5 lg:p-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-950 dark:text-emerald-300">
            3. Agent Run Result - Collaboration View
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl dark:text-white">
            Scenario Run Result
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="rounded-md border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10">
            <Download className="size-4" />
            Export
          </Button>
          <Button className="rounded-md bg-emerald-700 text-white hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400">
            <Send className="size-4" />
            Send Brief
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_24rem]">
        <div className="space-y-6">
          <RunResultSummary />
          <AgentCollaborationFlow />
          <ExecutiveSummaryCard />
          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl text-slate-950 dark:text-white">Recommended Actions</CardTitle>
                <Badge className="rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-100 dark:hover:bg-emerald-500/15">
                  3 actions
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {[
                "Offer standby shift to dock lead backup.",
                "Move Route 17 to senior driver pool.",
                "Escalate Zone C incident to command lead.",
              ].map((action, index) => (
                <div key={action} className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40">
                  <p className="font-mono text-xs text-emerald-700 dark:text-emerald-300">0{index + 1}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-800 dark:text-white">{action}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        <RiskScoreCard />
      </div>
    </div>
  );
}
