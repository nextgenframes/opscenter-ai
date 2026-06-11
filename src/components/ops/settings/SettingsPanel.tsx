"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  Bot,
  CheckCircle2,
  Clock3,
  Database,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Signal,
  XCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const appVersion = "0.1.0";

const apiKeys = [
  {
    name: "OpenAI API",
    env: "OPENAI_API_KEY",
    status: "configured",
    lastChecked: "2 min ago",
  },
  {
    name: "Supabase",
    env: "NEXT_PUBLIC_SUPABASE_URL",
    status: "configured",
    lastChecked: "2 min ago",
  },
  {
    name: "Vercel",
    env: "VERCEL_PROJECT_ID",
    status: "missing",
    lastChecked: "2 min ago",
  },
] as const;

const agents = [
  {
    name: "Staffing Agent",
    status: "online",
    task: "Callout analysis",
    latency: "180ms",
    success: "99.2%",
  },
  {
    name: "Scheduling Agent",
    status: "online",
    task: "Route resequencing",
    latency: "210ms",
    success: "98.6%",
  },
  {
    name: "Incident Agent",
    status: "online",
    task: "Safety triage",
    latency: "165ms",
    success: "99.0%",
  },
  {
    name: "Risk Agent",
    status: "online",
    task: "Risk scoring",
    latency: "245ms",
    success: "97.9%",
  },
  {
    name: "Executive Agent",
    status: "online",
    task: "Leadership summary",
    latency: "230ms",
    success: "98.4%",
  },
] as const;

const updates = [
  {
    version: "0.1.0",
    date: "June 11, 2026",
    title: "Hackathon demo build",
    detail: "Added Band room, multi-agent handoffs, demo scenarios, and settings status center.",
  },
  {
    version: "0.0.9",
    date: "June 10, 2026",
    title: "Agent workflow prototype",
    detail: "Added staffing, scheduling, incident, risk, and executive mock agents.",
  },
  {
    version: "0.0.8",
    date: "June 10, 2026",
    title: "Enterprise UI pass",
    detail: "Updated dashboard, dark mode, fleet visuals, and collaboration result page.",
  },
] as const;

function statusBadge(status: string) {
  const online = status === "online" || status === "configured" || status === "healthy";

  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-md",
        online
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-100"
          : "border-red-200 bg-red-50 text-red-700 dark:border-red-400/30 dark:bg-red-500/15 dark:text-red-100",
      )}
    >
      {online ? <CheckCircle2 className="size-3" /> : <XCircle className="size-3" />}
      {status}
    </Badge>
  );
}

export function SettingsPanel() {
  const [lastRefresh, setLastRefresh] = useState("Just now");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const systemScore = useMemo(() => 92, []);

  function refreshStatus() {
    setIsRefreshing(true);
    window.setTimeout(() => {
      setLastRefresh(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setIsRefreshing(false);
    }, 600);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["System Status", "Healthy", Activity],
          ["Version", appVersion, ShieldCheck],
          ["Agents Online", "5 / 5", Bot],
          ["API Keys", "2 / 3", KeyRound],
        ].map(([label, value, Icon]) => (
          <Card key={label as string} className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{label as string}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{value as string}</p>
                </div>
                <div className="grid size-11 place-items-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-400/25">
                  <Icon className="size-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl text-slate-950 dark:text-white">Viewing Status</CardTitle>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Live mock health for app, agents, keys, and data layer.
                </p>
              </div>
              <Button
                onClick={refreshStatus}
                variant="outline"
                className="rounded-md border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <RefreshCw className={cn("size-4", isRefreshing && "animate-spin")} />
                Refresh
              </Button>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Overall readiness
                  </span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-300">
                    {systemScore}%
                  </span>
                </div>
                <Progress value={systemScore} className="h-2 bg-slate-100 dark:bg-white/10" />
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {[
                  ["App Runtime", "healthy", Signal],
                  ["Mock Database", "healthy", Database],
                  ["Agent Runner", "healthy", Bot],
                ].map(([label, status, Icon]) => (
                  <div
                    key={label as string}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40"
                  >
                    <Icon className="size-5 text-emerald-700 dark:text-emerald-300" />
                    <p className="mt-3 font-semibold text-slate-950 dark:text-white">{label as string}</p>
                    <div className="mt-2">{statusBadge(status as string)}</div>
                  </div>
                ))}
              </div>
              <p className="flex items-center gap-2 text-xs text-slate-500">
                <Clock3 className="size-3" />
                Last refresh: {lastRefresh}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
            <CardHeader>
              <CardTitle className="text-xl text-slate-950 dark:text-white">Agent Work Checks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {agents.map((agent) => (
                <div
                  key={agent.name}
                  className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40 md:grid-cols-[1fr_auto_auto_auto]"
                >
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">{agent.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{agent.task}</p>
                  </div>
                  {statusBadge(agent.status)}
                  <p className="font-mono text-sm text-slate-600 dark:text-slate-300">{agent.latency}</p>
                  <p className="font-mono text-sm text-emerald-700 dark:text-emerald-300">
                    {agent.success}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
            <CardHeader>
              <CardTitle className="text-xl text-slate-950 dark:text-white">API Key Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {apiKeys.map((key) => (
                <div key={key.env} className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{key.name}</p>
                      <p className="mt-1 font-mono text-xs text-slate-500">{key.env}</p>
                    </div>
                    {statusBadge(key.status)}
                  </div>
                  <p className="mt-3 text-xs text-slate-500">Last checked {key.lastChecked}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
            <CardHeader>
              <CardTitle className="text-xl text-slate-950 dark:text-white">Updates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {updates.map((update) => (
                <div key={update.version} className="border-l-2 border-emerald-300 pl-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-950 dark:text-white">{update.title}</p>
                    <Badge variant="outline" className="rounded-md border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-300">
                      v{update.version}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{update.date}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {update.detail}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
