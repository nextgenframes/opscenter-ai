"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StoredAgent = {
  name: string;
  analyzed: string;
  output: string;
  status: "complete";
};

type StoredRun = {
  problem: string;
  agents: StoredAgent[];
  completedAt: string;
};

export function RunResultSummary() {
  const [run] = useState<StoredRun | null>(() => {
    if (typeof window === "undefined") return null;

    const rawRun = window.sessionStorage.getItem("opscenter:lastRun");
    if (!rawRun) return null;

    try {
      return JSON.parse(rawRun) as StoredRun;
    } catch {
      return null;
    }
  });

  if (!run) return null;

  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-xl text-slate-950 dark:text-white">Scenario Result</CardTitle>
          <Badge className="rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-100 dark:hover:bg-emerald-500/15">
            Complete
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/50">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            Operations Problem
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-200">{run.problem}</p>
        </div>

        <div className="mt-4 grid gap-3">
          {run.agents.map((agent) => (
            <div key={agent.name} className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-400/20 dark:bg-emerald-500/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="size-4 text-emerald-700 dark:text-emerald-200" />
                  <p className="font-medium text-slate-950 dark:text-white">{agent.name}</p>
                </div>
                <Badge variant="outline" className="rounded-md border-emerald-200 text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-100">
                  complete
                </Badge>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <span className="text-slate-500">Analyzed: </span>
                {agent.analyzed}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <span className="text-slate-500">Output: </span>
                {agent.output}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
