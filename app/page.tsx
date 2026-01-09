"use client";

import { useEffect, useState } from "react";
import { CommandPanel } from "@/components/CommandPanel";
import { MetricCard } from "@/components/MetricCard";
import { StatusCard } from "@/components/StatusCard";
import { commands, metrics } from "@/data/mock";
import type { Metric } from "@/data/mock";

export default function Page() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  const loadingStages: {
    title: string;
    detail: string;
    eta: string;
    status: "done" | "in-progress" | "pending";
  }[] = [
    {
      title: "Autenticando e validando scopes",
      detail: "Tokens seguros, intents verificados e rate limits negociados.",
      eta: "320 ms",
      status: "done",
    },
    {
      title: "Sincronizando slash commands",
      detail: "Registrando comandos globais e específicos por guild.",
      eta: "1.2 s",
      status: "in-progress",
    },
    {
      title: "Registrando listeners críticos",
      detail: "Gateway, webhooks e watchers de auditoria.",
      eta: "aguardando",
      status: "pending",
    },
    {
      title: "Warmup de cache distribuído",
      detail: "Guild cache, membros e permissões primadas para respostas rápidas.",
      eta: "aguardando",
      status: "pending",
    },
  ];

  const healthSignals: {
    label: string;
    value: string;
    trend: string;
    progress: number;
    tone: "discord" | "mint" | "blush";
  }[] = [
    {
      label: "Gateway",
      value: "Estável",
      trend: "+2.4% throughput",
      progress: 82,
      tone: "discord",
    },
    {
      label: "Erros de API",
      value: "0.07%",
      trend: "-12% nas últimas 24h",
      progress: 68,
      tone: "mint",
    },
    {
      label: "Fila de jobs",
      value: "12 pendentes",
      trend: "flush a cada 30s",
      progress: 54,
      tone: "blush",
    },
  ];

  const upcomingTasks: { title: string; detail: string; tag: string }[] = [
    {
      title: "Publicar changelog",
      detail: "Notas de versão v1.8.0 com breaking changes já validadas.",
      tag: "Documentação",
    },
    {
      title: "Liberar comandos beta",
      detail: "Slash commands experimentais habilitados para 5 guilds piloto.",
      tag: "Rollout",
    },
    {
      title: "Ativar alertas dinâmicos",
      detail: "Alertas de latência com thresholds por shard e horário.",
      tag: "Observabilidade",
    },
  ];

  const metricsToRender: (Metric | null)[] = isLoading
    ? Array.from({ length: 4 }, () => null)
    : metrics;

  const tasksToRender: ({ title: string; detail: string; tag: string } | null)[] = isLoading
    ? Array.from({ length: 3 }, () => null)
    : upcomingTasks;

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-glow blur-3xl" />
        <div className="absolute right-[-10%] top-40 h-96 w-96 rounded-full bg-gradient-to-br from-discord/30 via-mint/25 to-blush/25 blur-3xl" />
        <div className="absolute inset-0 bg-grid bg-[size:26px_26px]" />
        <div className="noise-overlay" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-16 pt-12 md:px-10 md:pt-16">
        <header className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between animate-fade-up animate-delay-1">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-200">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-gray-200">Discord Bot</span>
              <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-300">Online</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gray-200">Env v1.8 Canary</span>
            </div>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
                Astra, seu copiloto para comunidades em tempo real.
              </h1>
              <p className="max-w-3xl text-base text-gray-200 md:text-lg">
                Orquestração de carregamento com métricas vivas, timeline de inicialização e sinais de saúde para mostrar que o bot está pronto antes mesmo do primeiro comando.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-gray-200">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-mint" /> Deploy Canary
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-discord" /> Slash Commands prontos
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-blush" /> Observabilidade ativa
              </span>
              <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-discord to-mint px-4 py-1.5 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white/30">
                Convidar bot
                <span className="text-base">↗</span>
              </button>
            </div>
          </div>
          <div className="w-full max-w-md lg:w-auto animate-fade-up animate-delay-2">
            <StatusCard />
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-3 animate-fade-up animate-delay-2">
          <article className="glass-surface relative overflow-hidden rounded-3xl border border-white/10 p-6 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/0" />
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-gray-300/80">Timeline</p>
                  <h2 className="text-2xl font-semibold">Inicialização assistida</h2>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-gray-200">Observando em tempo real</span>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {isLoading
                  ? Array.from({ length: 4 }).map((_, idx) => (
                      <div key={idx} className="skeleton-surface h-24" />
                    ))
                  : loadingStages.map((stage) => {
                      const tone =
                        stage.status === "done"
                          ? "bg-mint text-mint"
                          : stage.status === "in-progress"
                            ? "bg-discord text-discord"
                            : "bg-white/10 text-gray-200";

                      return (
                        <div
                          key={stage.title}
                          className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                        >
                          <div className="flex items-start gap-3">
                            <span className="relative mt-0.5 inline-flex h-3.5 w-3.5 items-center justify-center">
                              <span
                                className={`absolute inline-flex h-full w-full ${
                                  stage.status === "done"
                                    ? "animate-ping rounded-full bg-mint/40"
                                    : stage.status === "in-progress"
                                      ? "animate-pulse rounded-full bg-discord/35"
                                      : ""
                                }`}
                              />
                              <span className={`relative inline-flex h-3.5 w-3.5 rounded-full ${tone}`} />
                            </span>
                            <div className="space-y-1">
                              <p className="text-sm font-semibold text-white">{stage.title}</p>
                              <p className="text-xs text-gray-300">{stage.detail}</p>
                            </div>
                          </div>
                          <span className="text-xs text-gray-300">{stage.eta}</span>
                        </div>
                      );
                    })}
              </div>
            </div>
          </article>

          <article className="glass-surface relative overflow-hidden rounded-3xl border border-white/10 p-6">
            <div className="absolute inset-0 bg-gradient-to-b from-white/6 via-transparent to-white/0" />
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-gray-300/80">Saúde</p>
                  <h2 className="text-xl font-semibold">Sinais imediatos</h2>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-gray-200">SLO 99.9%</span>
              </div>
              <div className="space-y-3">
                {isLoading
                  ? Array.from({ length: 3 }).map((_, idx) => (
                      <div key={idx} className="skeleton-surface h-20" />
                    ))
                  : healthSignals.map((signal) => (
                      <div key={signal.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs uppercase tracking-[0.18em] text-gray-300">{signal.label}</p>
                            <p className="text-lg font-semibold text-white">{signal.value}</p>
                            <p className="text-xs text-gray-300">{signal.trend}</p>
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                              signal.tone === "mint"
                                ? "bg-mint/15 text-mint"
                                : signal.tone === "discord"
                                  ? "bg-discord/15 text-discord"
                                  : "bg-blush/15 text-blush"
                            }`}
                          >
                            Live
                          </span>
                        </div>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${
                              signal.tone === "mint"
                                ? "from-mint/60 to-mint"
                                : signal.tone === "discord"
                                  ? "from-discord/60 to-discord"
                                  : "from-blush/60 to-blush"
                            }`}
                            style={{ width: `${signal.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
              </div>
            </div>
          </article>
        </section>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metricsToRender.map((metric, index) => (
            <div
              key={metric ? metric.label : index}
              className="animate-fade-up"
              style={{ animationDelay: `${140 + index * 70}ms` }}
            >
              {metric ? <MetricCard {...metric} /> : <div className="skeleton-surface h-56 rounded-3xl" />}
            </div>
          ))}
        </section>

        <section className="glass-surface relative overflow-hidden rounded-3xl border border-white/10 p-6 animate-fade-up animate-delay-3">
          <div className="absolute inset-0 bg-gradient-to-r from-white/6 via-transparent to-white/0" />
          <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.3em] text-gray-300/80">Próximas ações</p>
              <h2 className="text-xl font-semibold">Checklist rápido</h2>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-gray-200">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-mint" /> Segurança ok
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-discord" /> Build aprovado
              </span>
            </div>
          </div>
          <div className="relative z-10 mt-4 grid gap-3 md:grid-cols-3">
            {tasksToRender.map((task, idx) => (
              <div
                key={task ? task.title : idx}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-white/25"
              >
                {task ? (
                  <>
                    <div className="mb-2 flex items-center justify-between text-xs text-gray-300">
                      <span className="rounded-full bg-white/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]">{task.tag}</span>
                      <span className="text-gray-400">ETA: breve</span>
                    </div>
                    <p className="text-sm font-semibold text-white">{task.title}</p>
                    <p className="text-xs text-gray-300">{task.detail}</p>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs text-gray-300">
                      <span className="h-6 w-20 skeleton-bar" />
                      <span className="h-4 w-14 skeleton-bar" />
                    </div>
                    <div className="h-4 w-44 skeleton-bar" />
                    <div className="h-3 w-36 skeleton-bar" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="animate-fade-up animate-delay-4">
          {isLoading ? (
            <div className="glass-surface relative overflow-hidden rounded-3xl border border-white/10 p-6 md:p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-white/3 via-transparent to-white/0" />
              <div className="relative z-10 grid gap-4 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="skeleton-surface h-28" />
                ))}
              </div>
            </div>
          ) : (
            <CommandPanel commands={commands} />
          )}
        </div>
      </div>
    </main>
  );
}
