"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Command } from "@/data/mock";

type Props = {
  commands: Command[];
};

const categoryPalette: Record<string, string> = {
  Moderação: "bg-blush/15 text-blush border-blush/30",
  Música: "bg-discord/15 text-discord border-discord/30",
  Utilidades: "bg-mint/15 text-mint border-mint/30",
  Diversão: "bg-white/10 text-white border-white/20",
};

export function CommandPanel({ commands }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const categories = useMemo(() => {
    const unique = Array.from(new Set(commands.map((cmd) => cmd.category)));
    return ["Todos", ...unique];
  }, [commands]);

  const categoryCounts = useMemo(() => {
    return commands.reduce<Record<string, number>>((acc, cmd) => {
      acc[cmd.category] = (acc[cmd.category] ?? 0) + 1;
      return acc;
    }, {});
  }, [commands]);

  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const [query, setQuery] = useState<string>("");
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);

  const filtered = useMemo(() => {
    return commands.filter((cmd) => {
      const matchesCategory =
        activeCategory === "Todos" || cmd.category === activeCategory;
      const matchesQuery = cmd.name.toLowerCase().includes(query.toLowerCase()) ||
        cmd.description.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, commands, query]);

  useEffect(() => {
    setHighlightedIndex(filtered.length ? 0 : -1);
  }, [filtered.length]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isMetaK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isMetaK) {
        event.preventDefault();
        inputRef.current?.focus();
      }

      if (!filtered.length) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setHighlightedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setHighlightedIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [filtered.length]);

  return (
    <section className="glass-surface relative overflow-hidden rounded-3xl border border-white/10 p-6 md:p-8" aria-label="Comandos do bot">
      <div className="absolute inset-0 bg-gradient-to-br from-white/3 via-transparent to-white/0" />
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-300/80">Comandos</p>
            <h2 className="text-2xl font-semibold md:text-3xl">Explore o que o bot já entende</h2>
            <p className="text-sm text-gray-300">
              Pesquisa instantânea e filtros por categoria para validar a experiência do usuário.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:w-80">
            <div className="relative">
              <input
                ref={inputRef}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/10"
                placeholder="Buscar comando ou palavra-chave (Ctrl/Cmd + K)"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400" aria-live="polite">
                {filtered.length} itens
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-3 py-1.5 text-sm transition duration-200 ${
                    activeCategory === category
                      ? "border-white/50 bg-white/10 text-white shadow-soft"
                      : "border-white/10 bg-white/5 text-gray-200 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="mr-2">{category}</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-gray-200">
                    {category === "Todos" ? commands.length : categoryCounts[category] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-gray-200">
              <p className="font-semibold text-white">Nenhum comando encontrado</p>
              <p className="text-gray-300">Ajuste o filtro ou revise categorias. Precisa de ajuda? Abra um ticket.</p>
            </div>
          )}

          {filtered.map((command, index) => {
            const isActive = index === highlightedIndex;
            return (
              <article
                key={command.name}
                className={`group relative overflow-hidden rounded-2xl border bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/8 ${
                  isActive ? "border-white/40 shadow-soft" : "border-white/10"
                }`}
                onMouseEnter={() => setHighlightedIndex(index)}
              >
                <div className="absolute inset-0 opacity-0 blur-2xl transition duration-300 group-hover:opacity-40 group-hover:blur-3xl" style={{
                  background: "radial-gradient(circle at 20% 20%, rgba(86,98,246,0.35), transparent 30%), radial-gradient(circle at 80% 0%, rgba(76,225,182,0.25), transparent 35%)",
                }} />
                <div className="relative z-10 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">{command.name}</h3>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        categoryPalette[command.category] ?? "bg-white/10 text-white border-white/20"
                      }`}
                    >
                      {command.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-200">{command.description}</p>
                  <div className={`rounded-xl border px-4 py-2 text-xs transition duration-200 ${
                    isActive
                      ? "border-white/40 bg-midnight-700/90 text-white"
                      : "border-white/10 bg-midnight-700/80 text-gray-300 group-hover:border-white/25 group-hover:text-white"
                  }`}>
                    {command.usage}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
