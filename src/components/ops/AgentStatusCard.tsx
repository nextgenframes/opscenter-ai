import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const toneMap = {
  blue: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-200 dark:border-sky-400/20",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:border-emerald-400/20",
  rose: "bg-red-50 text-red-700 border-red-200 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-400/20",
};

type AgentStatusCardProps = {
  agent: string;
  status: string;
  summary: string;
  time: string;
  tone: keyof typeof toneMap;
  icon: LucideIcon;
};

export function AgentStatusCard({
  agent,
  status,
  summary,
  tone,
  icon: Icon,
}: AgentStatusCardProps) {
  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.045]">
      <CardContent className="p-3">
        <div className="flex items-start gap-3">
          <div className="mt-1 grid size-9 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-slate-900 dark:text-emerald-200 dark:ring-white/10">
            <Icon className="size-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate font-medium text-slate-950 dark:text-white">{agent}</p>
              <Badge variant="outline" className={cn("shrink-0 rounded-md", toneMap[tone])}>
                {status}
              </Badge>
            </div>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">{summary}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
