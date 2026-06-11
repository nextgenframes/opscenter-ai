import Link from "next/link";
import { BarChart3, Bot, Car, ChevronDown, FileText, History, PlusCircle, Settings, Users } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { opsSignals } from "@/lib/mock-data";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Overview", href: "/", icon: BarChart3 },
  { label: "New Scenario", href: "/new-scenario", icon: PlusCircle },
  { label: "History", href: "/history", icon: History },
  { label: "Agents", href: "/agent-run-result", icon: Users },
  { label: "Band Room", href: "/band-room", icon: Bot },
  { label: "Reports", href: "/history", icon: FileText },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white/85 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80 lg:block">
      <div className="flex h-full flex-col">
        <Link href="/" className="block">
          <div className="grid size-12 place-items-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-400/30">
            <Car className="size-8" />
          </div>
          <div className="mt-4">
            <p className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">OpsCenter AI</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Operations Command Center</p>
          </div>
        </Link>

        <Separator className="my-6 bg-slate-200 dark:bg-white/10" />

        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-800 dark:text-slate-300 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-100"
            >
              <item.icon className="size-4 text-slate-700 dark:text-emerald-300" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="flex items-center gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
            <div className="size-10 rounded-full bg-gradient-to-br from-orange-200 to-orange-500" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">Alex Johnson</p>
              <p className="truncate text-xs text-slate-500">Operations Manager</p>
            </div>
            <ChevronDown className="size-4 text-slate-500" />
          </div>
          <ThemeToggle />
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-500">
            Ops Signals
          </p>
          <div className="mt-4 space-y-3">
            {opsSignals.map((signal) => (
              <div key={signal.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <signal.icon className="size-4 text-emerald-600 dark:text-emerald-300" />
                  {signal.label}
                </span>
                <span className="font-mono text-sm text-slate-950 dark:text-white">{signal.value}</span>
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
