import { AgentStatusCard } from "@/components/ops/AgentStatusCard";
import { MetricCard } from "@/components/ops/MetricCard";
import { OperationsOverviewChart } from "@/components/ops/OperationsOverviewChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { agentRuns, metrics } from "@/lib/mock-data";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl p-5 lg:p-8">
      <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-950 dark:text-emerald-300">
            1. Dashboard
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl dark:text-white">
            Overview
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 md:text-base dark:text-slate-400">
            Real-time view of your operations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/new-scenario"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-emerald-700 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            <Plus className="size-4" />
            New Scenario
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
          <CardHeader>
            <CardTitle className="text-lg text-slate-950 dark:text-white">Recent Agent Runs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              {agentRuns.map((run) => (
                <AgentStatusCard key={run.agent} {...run} />
              ))}
            </div>
            <Link href="/history" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              View all history
              <ArrowRight className="size-4" />
            </Link>
          </CardContent>
        </Card>
        <OperationsOverviewChart />
      </section>
    </div>
  );
}
