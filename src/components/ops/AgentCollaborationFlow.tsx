"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  Bot,
  CalendarClock,
  ClipboardCheck,
  Route,
  ShieldAlert,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { runOpsAgents } from "@/lib/agents";
import { scenarioDefaults } from "@/lib/mock-data";

type StoredRun = {
  problem: string;
};

const fallbackScenario = scenarioDefaults[0];

const flowIcons = [Users, Route, ShieldAlert, Bot, ClipboardCheck];

export function AgentCollaborationFlow() {
  const [scenario] = useState(() => {
    if (typeof window === "undefined") return fallbackScenario;

    const rawRun = window.sessionStorage.getItem("opscenter:lastRun");
    if (!rawRun) return fallbackScenario;

    try {
      return (JSON.parse(rawRun) as StoredRun).problem || fallbackScenario;
    } catch {
      return fallbackScenario;
    }
  });

  const result = useMemo(() => runOpsAgents(scenario), [scenario]);
  const steps = [
    {
      agentName: result.agents.staffing.agentName,
      headline: "Staffing Agent finds staffing gap",
      inputReceived: "User scenario with operator callouts, route coverage need, and safety pickup context.",
      decisionMade: result.agents.staffing.findings[0],
      handoff: "Send staffing gap, standby plan, and overtime recommendation to Scheduling Agent.",
      badge: `${result.agents.staffing.confidenceScore}% confidence`,
    },
    {
      agentName: result.agents.scheduling.agentName,
      headline: "Scheduling Agent uses Staffing Agent output",
      inputReceived: "Staffing gap count, standby availability assumption, 18 route requirement.",
      decisionMade: result.agents.scheduling.findings[1],
      handoff: "Hand route resequencing and vehicle constraint notes to Incident Agent.",
      badge: `${result.agents.scheduling.confidenceScore}% confidence`,
    },
    {
      agentName: result.agents.incident.agentName,
      headline: "Incident Agent reviews vehicle availability",
      inputReceived: "Schedule changes, unavailable vehicles, safety-sensitive pickup window.",
      decisionMade: result.agents.incident.findings[0],
      handoff: "Pass safety severity, checkpoint need, and escalation trigger to Risk Agent.",
      badge: `${result.agents.incident.confidenceScore}% confidence`,
    },
    {
      agentName: result.agents.risk.agentName,
      headline: "Risk Agent combines staffing + scheduling + incident data",
      inputReceived: "Staffing shortage, vehicle constraint, route sequence, safety pickup severity.",
      decisionMade: `Risk scored at ${result.riskScore}/100 with ${result.incidentSeverity} incident severity.`,
      handoff: "Send risk drivers and control recommendations to Executive Agent.",
      badge: `${result.riskScore}/100 risk`,
    },
    {
      agentName: result.agents.executive.agentName,
      headline: "Executive Agent creates final summary",
      inputReceived: "All agent findings, confidence scores, risk score, and recommended controls.",
      decisionMade: result.executiveSummary,
      handoff: "Deliver command-ready action plan to operations leadership.",
      badge: `${result.agents.executive.confidenceScore}% confidence`,
    },
  ];

  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="text-xl text-slate-950 dark:text-white">Agent Collaboration Timeline</CardTitle>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Each agent consumes prior output, makes a decision, then hands off a tighter task.
            </p>
          </div>
          <Badge className="rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-100 dark:hover:bg-emerald-500/15">
            Band of Agents
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-400/20 dark:bg-emerald-500/10">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-100 dark:ring-emerald-400/30">
              <CalendarClock className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950 dark:text-white">User Scenario</p>
              <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{scenario}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {steps.map((step, index) => {
            const Icon = flowIcons[index];

            return (
              <div key={step.agentName}>
                <div className="flex justify-center py-1 text-emerald-600 dark:text-emerald-200">
                  <ArrowDown className="size-5" />
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/45">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-100 dark:ring-emerald-400/25">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                          {step.agentName}
                        </p>
                        <h3 className="mt-1 text-base font-semibold text-slate-950 dark:text-white">
                          {step.headline}
                        </h3>
                      </div>
                    </div>
                    <Badge variant="outline" className="rounded-md border-emerald-200 text-emerald-700 dark:border-white/10 dark:text-emerald-100">
                      {step.badge}
                    </Badge>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.035]">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                        Input Received
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {step.inputReceived}
                      </p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.035]">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                        Decision Made
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-200">
                        {step.decisionMade}
                      </p>
                    </div>
                    <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-400/20 dark:bg-emerald-500/10">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                        Handoff To Next Agent
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-200">{step.handoff}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
