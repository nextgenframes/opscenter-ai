import { AgentTimeline } from "@/components/ops/AgentTimeline";
import { ScenarioInput } from "@/components/ops/ScenarioInput";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, Clock, Route, Shield, Users, Wrench } from "lucide-react";

const scenarioContext = [
  { label: "Callouts", value: "5 operators", icon: Users },
  { label: "Vehicles Unavailable", value: "2 vehicles", icon: Wrench },
  { label: "Routes", value: "18 total routes", icon: Route },
  { label: "Special Consideration", value: "1 safety-sensitive window", icon: Shield },
  { label: "Timeframe", value: "Tomorrow (Next 24h)", icon: Clock },
];

export default function NewScenarioPage() {
  return (
    <div className="mx-auto max-w-7xl p-5 lg:p-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-950 dark:text-emerald-300">
            2. New Scenario
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl dark:text-white">
            Create New Scenario
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Describe the operational situation.</p>
        </div>
        <button className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white">
          Load Demo Scenario
          <ChevronDown className="size-4" />
        </button>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_24rem]">
        <ScenarioInput />
        <div className="space-y-6">
          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
            <CardHeader>
              <CardTitle className="text-xl text-slate-950 dark:text-white">Scenario Context</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {scenarioContext.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-lg px-1 py-2"
                >
                  <div className="grid size-10 place-items-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-400/25">
                    <item.icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">{item.label}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{item.value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="rounded-lg border-slate-200 bg-emerald-50/70 shadow-sm dark:border-white/10 dark:bg-emerald-500/10">
            <CardHeader>
              <CardTitle className="text-lg text-slate-950 dark:text-white">Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                Provide as much detail as possible for better recommendations.
              </p>
            </CardContent>
          </Card>
          <AgentTimeline />
        </div>
      </div>
    </div>
  );
}
