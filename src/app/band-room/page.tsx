import { Bot, CheckCircle2, Send, ShieldAlert, Users, Wrench } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const messages = [
  {
    agent: "Staffing Agent",
    time: "9:41:02 AM",
    message:
      "I analyzed callouts and availability. We have a gap of 5 operators for 18 required routes.",
    status: "Context Shared",
    icon: Users,
    tone: "blue",
  },
  {
    agent: "Scheduling Agent",
    time: "9:41:18 AM",
    message:
      "Received staffing plan. Optimizing schedule to cover all routes with minimal disruption.",
    status: "Context Received",
    icon: Bot,
    tone: "green",
  },
  {
    agent: "Incident Agent",
    time: "9:41:35 AM",
    message:
      "Checking vehicle status. 2 vehicles are unavailable due to maintenance, impacting Routes 7, 8, 12, and 16.",
    status: "Context Received",
    icon: ShieldAlert,
    tone: "red",
  },
  {
    agent: "Risk Agent",
    time: "9:41:52 AM",
    message:
      "Received staffing, scheduling, and incident data. Calculating operational risk across safety, SLA, staffing, and customer impact.",
    status: "Context Received",
    icon: Wrench,
    tone: "orange",
  },
  {
    agent: "Executive Agent",
    time: "9:42:08 AM",
    message:
      "Compiling findings into executive summary and recommended actions for leadership.",
    status: "Context Received",
    icon: CheckCircle2,
    tone: "purple",
  },
];

const agents = ["Staffing Agent", "Scheduling Agent", "Incident Agent", "Risk Agent", "Executive Agent"];

const toneClass = {
  blue: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-200 dark:ring-blue-400/25",
  green:
    "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-400/25",
  red: "bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/15 dark:text-red-200 dark:ring-red-400/25",
  orange:
    "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-500/15 dark:text-orange-200 dark:ring-orange-400/25",
  purple:
    "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-500/15 dark:text-violet-200 dark:ring-violet-400/25",
};

export default function BandRoomPage() {
  return (
    <div className="mx-auto max-w-7xl p-5 lg:p-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-950 dark:text-emerald-300">
            4. Band Agent Room - Live Communication
          </p>
          <div className="mt-3 flex items-center gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl dark:text-white">
              Band Agent Room
            </h1>
            <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-100">
              Live
            </Badge>
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Agents collaborating in real-time.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_18rem]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Button variant="outline" className="rounded-md border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white">
              All Messages
            </Button>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              Auto-scroll
              <span className="h-6 w-11 rounded-full bg-emerald-600 p-1">
                <i className="block size-4 translate-x-5 rounded-full bg-white" />
              </span>
            </div>
          </div>

          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
            <CardContent className="divide-y divide-slate-200 p-0 dark:divide-white/10">
              {messages.map((message) => (
                <div key={message.agent} className="flex items-start gap-4 p-4">
                  <div className={`grid size-10 shrink-0 place-items-center rounded-full ring-1 ${toneClass[message.tone as keyof typeof toneClass]}`}>
                    <message.icon className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-slate-950 dark:text-white">{message.agent}</p>
                      <p className="font-mono text-xs text-slate-500">{message.time}</p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {message.message}
                    </p>
                  </div>
                  <Badge className="rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-100">
                    {message.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <input
              className="h-11 flex-1 rounded-md border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none dark:border-white/10 dark:bg-slate-950 dark:text-white"
              placeholder="Type a message to agents..."
            />
            <Button className="h-11 rounded-md bg-emerald-700 px-6 text-white hover:bg-emerald-600">
              <Send className="size-4" />
              Send
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
            <CardHeader>
              <CardTitle className="text-base text-slate-950 dark:text-white">Agents in Room</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {agents.map((agent) => (
                <div key={agent} className="flex items-center gap-3">
                  <div className="grid size-9 place-items-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                    <Bot className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">{agent}</p>
                    <p className="text-xs text-emerald-700">Online</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055]">
            <CardHeader>
              <CardTitle className="text-base text-slate-950 dark:text-white">Room Context</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Scenario:</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">Staffing shortage tomorrow</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Run ID:</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">2305</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Started:</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">9:41 AM</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
