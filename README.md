# Astra Bot Loading Page

Landing/loading page para portfolio de um bot Discord, construída em Next.js (App Router), React, TypeScript e Tailwind CSS. Interface 100% frontend com dados mockados, focada em acabamento visual, microanimações, skeletons reais e responsividade.

## Destaques
- Micro-motions e stagger em herói, métricas, timeline e painel de comandos.
- Skeletons consistentes para timeline, métricas, checklist e comandos (estado “loading” realista).
- Status card com sparkline de latência, badge de deploy e métricas rápidas.
- Command Panel com busca instantânea, hotkey (Ctrl/Cmd + K), navegação por setas e estado vazio claro.
- Gradientes, vidro, noise overlay suave e tipografia refinada para uso em portfolio.

## Stack
- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS 3
- ESLint (core-web-vitals)

## Requisitos
- Node.js 18+ (recomendado) e npm

## Como rodar
1. Instalar dependências: `npm install`
2. Dev server: `npm run dev` (http://localhost:3000)
3. Lint: `npm run lint`
4. Build de produção: `npm run build`

## Scripts
- `npm run dev` — ambiente de desenvolvimento
- `npm run lint` — checagem de lint
- `npm run build` — build de produção

## Estrutura relevante
- app/layout.tsx — metadata e estilos base.
- app/page.tsx — layout principal (hero, timeline, sinais de saúde, métricas, checklist, comandos).
- components/ — componentes reutilizáveis: StatusCard, MetricCard, CommandPanel.
- data/mock.ts — métricas, status e lista de comandos mockados.
- app/globals.css — tokens visuais, grid de fundo, vidro, shimmer, noise overlay, animações.

## Personalização rápida
- Ajuste dados em data/mock.ts para métricas, status e comandos.
- Tweaks visuais em app/globals.css (gradientes, sombras, timings de animação).
- Tempo do estado loading simulado em app/page.tsx (`setTimeout` no `useEffect`).

## Acessibilidade e UX
- Contador de resultados com `aria-live` no Command Panel.
- Foco visível e hotkey para busca (Ctrl/Cmd + K) + navegação por setas.
- Skeletons garantem layout estável durante carregamento.

## Licença
Projeto licenciado sob MIT. Veja [LICENSE](LICENSE).
