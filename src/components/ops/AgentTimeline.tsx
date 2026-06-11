import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { timeline } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function AgentTimeline() {
  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
      <CardHeader>
        <CardTitle className="text-xl text-slate-950 dark:text-white">Agent Timeline</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {timeline.map((item) => (
          <div key={item.title} className="grid grid-cols-[4rem_1fr] gap-4">
            <p className="font-mono text-xs text-slate-500">{item.time}</p>
            <div className="relative border-l border-slate-200 pl-5 dark:border-white/10">
              <span
                className={cn(
                  "absolute -left-1.5 top-1 size-3 rounded-full ring-4 ring-white dark:ring-slate-950",
                  item.status === "active" ? "bg-emerald-500" : "bg-slate-400",
                  item.status === "done" && "bg-emerald-300",
                )}
              />
              <div className="flex items-center gap-2">
                <p className="font-medium text-slate-950 dark:text-white">{item.title}</p>
                <Badge variant="outline" className="rounded-md border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300">
                  {item.status}
                </Badge>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.detail}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
