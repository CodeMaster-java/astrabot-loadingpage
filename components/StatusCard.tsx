import { statusSummary } from "@/data/mock";

export function StatusCard() {
  const maxLatency = Math.max(...statusSummary.latencySeries);

  return (
    <div className="glass-surface relative overflow-hidden rounded-3xl border border-white/10 p-6 shadow-card">
      <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-glow opacity-30 blur-3xl" />
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-300">
            <span className="inline-flex h-2 w-2 animate-pulsefast rounded-full bg-green-300" />
            Live uptime
          </div>
          <span className="text-xs text-gray-300">{statusSummary.status}</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-200">
            Deploy {statusSummary.lastDeploy.env} · {statusSummary.lastDeploy.time}
          </span>
        </div>
        <h2 className="text-2xl font-semibold text-white">Bot iniciando com segurança</h2>
        <p className="max-w-2xl text-sm text-gray-200">
          Sincronizando shards, recarregando comandos de barra e preparando watchers de eventos. Tudo monitorado com alertas proativos.
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Latência", value: `${statusSummary.latencyMs} ms` },
            { label: "Shards", value: `${statusSummary.shardCount} ativos` },
            { label: "Versão", value: statusSummary.version },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200">
              <p className="text-xs uppercase tracking-[0.25em] text-gray-400">{item.label}</p>
              <p className="text-lg font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 h-2 rounded-full bg-white/10">
          <div className="shimmer h-full w-2/3 rounded-full" />
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <div className="flex items-center justify-between text-xs text-gray-300">
            <span className="uppercase tracking-[0.2em]">Latência (ultimos pontos)</span>
            <span className="text-gray-200">deploy {statusSummary.lastDeploy.commit}</span>
          </div>
          <div className="mt-3 flex items-end gap-2">
            {statusSummary.latencySeries.map((value, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1 text-[10px] text-gray-400">
                <div
                  className="w-3 rounded-full bg-gradient-to-t from-discord/40 to-discord"
                  style={{ height: `${Math.max(12, (value / maxLatency) * 42)}px` }}
                  aria-label={`latência ${value} ms`}
                />
                <span className="tabular-nums">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
