export type Metric = {
  label: string;
  value: string;
  hint: string;
  accent: "discord" | "mint" | "blush";
};

export type Command = {
  name: string;
  description: string;
  category: string;
  usage: string;
};

export const metrics: Metric[] = [
  {
    label: "Uptime",
    value: "99.98%",
    hint: "monitorado nas últimas 24h",
    accent: "mint",
  },
  {
    label: "Comandos executados",
    value: "128,403",
    hint: "+3.4% hoje",
    accent: "discord",
  },
  {
    label: "Servidores ativos",
    value: "842",
    hint: "+18 esta semana",
    accent: "mint",
  },
  {
    label: "Usuários alcançados",
    value: "1,520,394",
    hint: "+12.4k nas últimas 24h",
    accent: "blush",
  },
];

export const statusSummary = {
  latencyMs: 23,
  shardCount: 5,
  version: "v1.8.0",
  status: "Operacional",
  latencySeries: [28, 24, 26, 22, 25, 23, 21, 24],
  lastDeploy: {
    tag: "v1.8.0",
    time: "há 12 minutos",
    commit: "c1a2b3",
    env: "canary",
  },
};

export const commands: Command[] = [
  {
    name: "/moderate ban",
    description: "Bane um usuário e registra a auditoria com motivo e duração opcional.",
    category: "Moderação",
    usage: "/moderate ban @user --reason Flood de spam --days 7",
  },
  {
    name: "/moderate timeout",
    description: "Aplica um timeout com tempo customizado e mensagem automática ao usuário.",
    category: "Moderação",
    usage: "/moderate timeout @user 30m",
  },
  {
    name: "/music play",
    description: "Reproduz músicas com fila inteligente e crossfade suave entre faixas.",
    category: "Música",
    usage: "/music play never gonna give you up",
  },
  {
    name: "/music queue",
    description: "Exibe a fila atual com controles rápidos de pular, loop e limpar.",
    category: "Música",
    usage: "/music queue",
  },
  {
    name: "/utility ping",
    description: "Mostra latência do bot e saúde dos shards com um pequeno gráfico.",
    category: "Utilidades",
    usage: "/utility ping",
  },
  {
    name: "/utility role sync",
    description: "Sincroniza cargos entre servidores espelho com logs detalhados.",
    category: "Utilidades",
    usage: "/utility role sync",
  },
  {
    name: "/fun avatar",
    description: "Retorna o avatar em alta resolução e gera paleta de cores.",
    category: "Diversão",
    usage: "/fun avatar @user",
  },
  {
    name: "/fun quote",
    description: "Cria uma citação estilizada a partir de uma mensagem selecionada.",
    category: "Diversão",
    usage: "/fun quote <messageId>",
  },
];
