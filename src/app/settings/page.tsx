import { SettingsPanel } from "@/components/ops/settings/SettingsPanel";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-7xl p-5 lg:p-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-950 dark:text-emerald-300">
          Settings
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl dark:text-white">
          System Settings
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          View app health, version, updates, API key readiness, and agent status.
        </p>
      </div>

      <div className="mt-8">
        <SettingsPanel />
      </div>
    </div>
  );
}
