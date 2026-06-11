import { ArrowRight, Bot, Building2, GitBranch, Radar, ShieldAlert, Workflow } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const pitchItems = [
  {
    title: "Problem",
    icon: ShieldAlert,
    body: "Operations teams make high-impact decisions with fragmented staffing, route, incident, and risk data.",
  },
  {
    title: "Solution",
    icon: Radar,
    body: "OpsCenter AI is a multi-agent command center that helps operations teams manage staffing shortages, incidents, scheduling conflicts, and operational risk in real time.",
  },
  {
    title: "How Agents Work",
    icon: Bot,
    body: "Specialized agents analyze the same scenario from staffing, scheduling, incident, risk, and executive perspectives.",
  },
  {
    title: "Why Collaboration Matters",
    icon: GitBranch,
    body: "Each agent passes structured context forward, so later agents make decisions using prior findings instead of isolated prompts.",
  },
  {
    title: "Enterprise Use Case",
    icon: Building2,
    body: "Fleet operators, logistics teams, facilities teams, and field service leaders can coordinate live coverage recovery.",
  },
  {
    title: "Demo Flow",
    icon: Workflow,
    body: "Pick a saved scenario, run agents, watch the Band Agent Room, then review the final command-ready handoff.",
  },
];

export function EnterprisePitchSection() {
  return (
    <section className="mt-8 rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:p-6 dark:border-white/10 dark:bg-white/[0.045] dark:shadow-2xl dark:shadow-black/20">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <Badge className="rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-100 dark:hover:bg-emerald-500/15">
            Enterprise Hackathon Pitch
          </Badge>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl dark:text-white">
            Real-time command layer for complex operations
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 md:text-base dark:text-slate-400">
            Built for moments when staffing, fleet availability, customer commitments, and
            safety risk all change at once.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-100">
          Demo path
          <ArrowRight className="size-4" />
          New Scenario
          <ArrowRight className="size-4" />
          Agent Run Result
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {pitchItems.map((item) => (
          <Card key={item.title} className="rounded-lg border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-950/45">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-100 dark:ring-emerald-400/25">
                  <item.icon className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.body}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
