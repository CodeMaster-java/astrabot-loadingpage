import { Metric } from "@/data/mock";

const accentMap: Record<Metric["accent"], string> = {
  discord: "from-discord/40 to-midnight-900",
  mint: "from-mint/40 to-midnight-900",
  blush: "from-blush/40 to-midnight-900",
};

const badgeMap: Record<Metric["accent"], string> = {
  discord: "bg-discord/20 text-discord",
  mint: "bg-mint/20 text-mint",
  blush: "bg-blush/20 text-blush",
};

export function MetricCard({ label, value, hint, accent }: Metric) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-6 shadow-soft transition hover:-translate-y-1 hover:border-white/20">
      
      {/* background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${accentMap[accent]} opacity-80`}
      />
      <div className="absolute inset-0 bg-black/40" />

      {/* content */}
      <div className="relative z-10 flex h-full flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-widest text-white/70">
            {label}
          </p>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${badgeMap[accent]}`}
          >
            24h
          </span>
        </div>

        <span className="text-4xl font-bold text-white md:text-5xl">
          {value}
        </span>

        <p className="text-sm text-white/75">{hint}</p>

        <div className="mt-auto flex items-center gap-2 text-xs text-white/60">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Tempo real
        </div>
      </div>
    </div>
  );
}
