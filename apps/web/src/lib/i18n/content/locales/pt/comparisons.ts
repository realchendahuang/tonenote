import type { ContentDictionary } from "../../../content-engine";

const dict: ContentDictionary = {
  "s.none": "Nenhum",
  "s.noneBuiltIn": "Não embutido",
  "u.docGenui":
    "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Comparação de UI Generativa | Tone UI",
  "u.docDs":
    "Base UI vs Radix UI e shadcn/ui — Comparação de Design Systems para React 19 | Tone UI",
  "u.tabDs": "Design Systems",
  "u.tabGenui": "UI Generativa",
  "u.h1Genui": "OpenUI vs. Google A2UI, AG-UI, json-render e Tone UI",
  "u.h1Ds": "Base UI vs. Radix UI, shadcn/ui e Tone UI",
  "u.switchTrack": "Trocar de trilha de comparação",
  "u.layers": "Camadas arquiteturais",
  "u.matrix": "Matriz de capacidades",
  "u.dim": "Dimensão",
  "u.stronger": "Mais forte",
  "u.choose": "Escolha Tone UI",
  "u.avoid": "Escolha outra ferramenta",
  "u.footer":
    "Verificado em {VERIFIED_DATE} · Escrito pela equipe Tone UI com base nos repositórios públicos upstream; links de terceiros servem apenas para verificação cruzada.",
  "d.l0.r": "Primitivas headless",
  "d.l0.p":
    "Primitivas React 19 sem estilo e acessíveis (`@base-ui/react`, prop `render`) mantidas pela MUI. A camada React 19 do Tone UI é construída diretamente sobre elas.",
  "d.l1.r": "Primitivas headless",
  "d.l1.p":
    "Primitivas React sem estilo consagradas (`@radix-ui/*`, padrão de slot `asChild`) com ampla adoção legada. O Tone UI não tem nenhuma dependência de `@radix-ui/*`.",
  "d.l2.r": "Registry e blocos",
  "d.l2.p":
    "Maior ecossistema de componentes React copiáveis e protocolo Registry aberto (compatível com Radix e Base UI). O Tone UI distribui via shadcn v3 / shadcn-vue.",
  "d.l3.r": "Direção de arte e polimento",
  "d.l3.p":
    "`Oil UI` explora direções de arte divergentes 0→1 (comparação de 3 vias); `Impeccable` executa 24 comandos de polimento agnósticos de estilo + SARIF em CI. Complementares a um sistema de marca fixo.",
  "d.l4.r": "Sistema de marca + Skill de IA",
  "d.l4.p":
    "Brand House puramente estático de carta única (neutro arquitetônico puro #ffffff/#0a0a0b, OKLCH, Apple G² superellipse(1.75)/(1.06), 11 princípios de design), compilado de um único esquema TS para React 19, Vue 3, Vanilla, 6 pontes nativas, GenUI e auditor offline.",
  "d.m0.d": "Papel arquitetural",
  "d.m0.t": "Brand House completo + UI multi-stack + skill de IA e auditor",
  "d.m0.p": "Apenas primitivas de comportamento React acessíveis sem estilo",
  "d.m0.s": "Componentes Tailwind copiáveis + protocolo Registry",
  "d.m0.k": "Direção de arte agnóstica de framework (`Oil UI`) e polimento (`Impeccable`)",
  "d.m0.w": "Camadas diferentes",
  "d.m1.d": "Primitivas e React 19",
  "d.m1.t": "React 19 construído sobre `@base-ui/react` (prop `render`, zero `@radix-ui/*`)",
  "d.m1.p": "Base UI: prop `render` moderna · Radix: ecossistema `asChild` maduro",
  "d.m1.s": "Suporta estilos Radix UI e Base UI via Registry",
  "d.m1.k": "N/A (guias e prompts, sem primitivas de runtime)",
  "d.m1.w": "**Base UI** (moderno) / **Radix** (legado)",
  "d.m2.d": "Liberdade sem vínculo de marca",
  "d.m2.t": "Baixa — impõe neutro puro 90/9/1, pesos `400/500/600` e vidro apenas em overlays",
  "d.m2.p": "Máxima — zero estilos embutidos",
  "d.m2.s": "Alta — tema Tailwind arbitrário",
  "d.m2.k": "Máxima (`Oil UI` cria mundos sob medida; `Impeccable` adapta-se a qualquer paleta)",
  "d.m3.d": "Ecossistema e blocos",
  "d.m3.t":
    "Em crescimento (`223` itens React, `116` primitivas UI, `38` SFCs UI Vue / `43` itens, `10` blocos)",
  "d.m3.p": "Base UI mantido pela MUI; grande ecossistema legado Radix",
  "d.m3.s": "Maior marketplace de Registry e blocos de terceiros no React",
  "d.m3.k": "`141` exemplos da galeria Oil UI; `24` comandos Impeccable",
  "d.m4.d": "Arte 0→1 e polimento arbitrário",
  "d.m4.t": "Carta única e serena; `tone.mjs compare` compara presets e antes/depois",
  "d.m4.s": "Prévia de presets de tema",
  "d.m4.k":
    "Página de arte divergente em 3 vias do `Oil UI` · `detect --sarif` do `Impeccable` em qualquer app",
  "d.m5.d": "Paridade multi-stack e nativa",
  "d.m5.t": "Um esquema TS → React 19, Vue 3, Vanilla, Svelte 5, SwiftUI, Compose, WXSS",
  "d.m5.p": "Somente React",
  "d.m5.s": "Foco em React (ports independentes da comunidade para Vue/Svelte)",
  "d.m5.k": "Markdown e CLI independentes de framework",
  "d.m6.d": "QA estático e em navegador real",
  "d.m6.t":
    "Auditorias estática / visual / de movimento, `tone.mjs` e `tone-inspector.js` via CDP sem Playwright",
  "d.m6.k":
    "`shoot.mjs` via CDP do `Oil UI` + revisão às cegas · `detect` renderizado do `Impeccable`",
  "d.m6.w": "**Tone UI / Oil UI** (conforme o escopo)",
  "d.m7.d": "Recuperação por IA e GenUI",
  "d.m7.t":
    "Docs L0–L3 (`start.md`, `retrieval-map.json`), revisão às cegas de 3 arquivos, `tone.mjs handoff`, `@tone-ui/sdk`, `@tone-ui/json-render` com `59` componentes",
  "d.m7.p": "Docs / `llms.txt`",
  "d.m7.s": "`llms.txt` e registro MCP",
  "d.m7.k": "Referências e comandos Markdown sob demanda",
  "d.c0.t": "Workbenches SaaS de longa duração, docs e AI Studios",
  "d.c0.d":
    "Mantenha o artesanato visual calmo e consistente ao longo de meses em React 19, Vue 3, Vanilla HTML e mobile nativo a partir de um único esquema TS sem deriva.",
  "d.c1.t": "Builds assistidos por IA e migrações em todo o repositório com QA rigoroso",
  "d.c1.d":
    "Combine `tone.mjs scan/fix/audit/verify` com isolamento de revisão às cegas de 3 arquivos (`review-dispatch` → `critic`) para que agentes de código não avaliem a própria saída.",
  "d.c2.t": "Generative UI restrita no mesmo sistema visual",
  "d.c2.d":
    "Reutilize `59` componentes reais em lista permitida, aprovações HITL, WebMCP e 8 compiladores de IM/Email sem manter um segundo kit de UI.",
  "d.c3.t": "Produtos bilíngues EN + CJK prontos para uso",
  "d.c3.d":
    "MiSans VF / HarmonyOS Sans / OPPO Sans auto-hospedadas combinadas com Instrument Sans, Inter `opsz` e espaçamento CJK calibrado.",
  "d.a0.t": "Campanhas de marketing pontuais que precisam de estilos de arte distintos",
  "d.a0.d":
    "O Tone UI fixa o neutro puro `90/9/1` e proíbe vidro decorativo em cards. Use **Oil UI** ou Tailwind livre para estéticas divergentes.",
  "d.a1.t": "Marca proprietária existente que só precisa de primitivas sem estilo",
  "d.a1.d":
    "Instale `@base-ui/react` (ou mantenha `@radix-ui/*`) diretamente em vez de lutar contra a carta de tokens do Tone UI.",
  "d.a2.t": "Marketplace máximo de templates de marketing da comunidade",
  "d.a2.d":
    "**shadcn/ui** tem o ecossistema mais amplo de blocos da comunidade prontos para usar e temas Tailwind sem restrições.",
  "d.a3.t": "Polir um app legado fora do Tone com gates SARIF no CI",
  "d.a3.d":
    "As 24 regras estáticas do Tone UI verificam a conformidade com `--tone-*`. Para comandos agnósticos de estilo ou saída SARIF em bases de código arbitrárias, escolha **Impeccable**.",
  "g.l0.r": "DSL posicional + runtime",
  "g.l0.p":
    "DSL posicional `OpenUI Lang` da Thesys reduz ~20–35% dos tokens de saída brutos. O Tone UI oferece pontes OpenUI em 4 camadas sem dependências obrigatórias.",
  "g.l1.r": "Protocolo de fio entre agentes confiáveis",
  "g.l1.p":
    "Envelope JSONL declarativo multiagente (`createSurface`, `updateComponents`, `userAction`) para agentes remotos não confiáveis. O Tone UI fala A2UI de forma bidirecional.",
  "g.l2.r": "Camada de transporte de eventos do agente",
  "g.l2.p":
    "Barramento de eventos SSE agnóstico de payload (`TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`) entre LangGraph, Mastra, CrewAI e ADK. Ortogonal a renderizadores.",
  "g.l3.r": "Renderizador JSON minimalista",
  "g.l3.p":
    "Flat Element Map agnóstico de sistema de design + renderizador JSONL RFC 6902 com a maior presença no npm em renderização JSON. Traga seu próprio kit de UI.",
  "g.l4.r": "GenUI de marca + hub de protocolos",
  "g.l4.p":
    "`@tone-ui/json-render` combina `59` componentes reais do Brand House com `dirtyPaths`, fluxos de reparo, WebMCP, DevTools offline, pontes OpenUI/A2UI/AG-UI e `8` compiladores de IM/Email.",
  "g.m0.d": "Camada arquitetural",
  "g.m0.t": "UI do Brand House + runtime GenUI + hub de protocolos/canais",
  "g.m0.o": "DSL posicional + runtime React/Vue",
  "g.m0.v": "Renderizador de especificação JSON com componentes fornecidos pelo usuário",
  "g.m0.a": "Especificação de protocolo entre agentes com confiança cruzada",
  "g.m0.u": "Barramento de transporte SSE Agent-to-UI",
  "g.m0.w": "Camadas ortogonais",
  "g.m1.d": "Formato de transmissão e decodificação",
  "g.m1.t": "Flat Map + RFC 6902 JSONL + JSON Schema + prompt TS compacto",
  "g.m1.o": "DSL posicional personalizada (`OpenUI Lang`)",
  "g.m1.a": "Envelope A2UI v1.0 JSONL + esquema Draft 2020-12",
  "g.m1.u": "Eventos SSE fortemente tipados (qualquer payload)",
  "g.m1.w": "**Tone / Vercel / A2UI** (decodificação restrita JSON Schema)",
  "g.m2.d": "Tokens de saída brutos",
  "g.m2.t": "Prompt TS compacto (-68% de entrada); saída JSONL minificada padrão",
  "g.m2.o": "Omite chaves repetidas — ~20–35% menos tokens de saída",
  "g.m2.v": "Patches JSONL minificados padrão",
  "g.m2.a": "Envelope JSONL estruturado (chaves explícitas)",
  "g.m2.u": "Apenas sobrecarga de enquadramento de eventos SSE",
  "g.m2.w": "**OpenUI** (-20–35% de saída)",
  "g.m3.d": "Adoção no ecossistema",
  "g.m3.t": "Registry shadcn modular estático mais recente `{TONE_UI_DISPLAY_VERSION}`",
  "g.m3.o": "OSS em rápido crescimento + ferramentas Thesys",
  "g.m3.v": "Maior volume de downloads npm em renderização JSON",
  "g.m3.a": "Grupo de trabalho Google A2A / ADK",
  "g.m3.u": "Maior adoção em frameworks de agentes",
  "g.m3.w": "**Vercel** (renderização) · **AG-UI** (transporte)",
  "g.m4.d": "Sistema de UI integrado",
  "g.m4.t": "`59` React 19 + `38` SFCs UI Vue + tokens AA neutro puro",
  "g.m4.o": "Kit `openui-ui` predefinido ou componentes próprios",
  "g.m4.v": "Nenhum integrado (traga seu design system)",
  "g.m4.a": "Apenas widgets de referência",
  "g.m4.u": "Nenhum (somente transporte)",
  "g.m5.d": "Streaming e segurança",
  "g.m5.t":
    "`lastValidChildren`, `dirtyPaths`, stream de reparo, proteção URL/ReDoS, HITL `destructive` fail-closed",
  "g.m5.o": "Parser incremental + estado de formulário `pristine`",
  "g.m5.v": "JSONL incremental + validação Zod",
  "g.m5.a": "Allowlist entre confianças + superfícies isoladas",
  "g.m5.u": "SSE resiliente + `STATE_DELTA` RFC 6902",
  "g.m5.w": "**Tone UI** (runtime) · **A2UI** (especificação)",
  "g.m6.d": "Interoperabilidade e DevTools",
  "g.m6.t":
    "OpenUI em 4 camadas + AG-UI + A2UI + WebMCP + DevTools 100% offline com zero telemetria",
  "g.m6.o": "OpenUI Lang + playground hospedado / AG-UI",
  "g.m6.v": "Integração com AI SDK; sem inspetor incluído",
  "g.m6.a": "Interoperabilidade A2A / ADK / AG-UI; zero telemetria",
  "g.m6.u": "Transporte universal + CopilotKit Cloud opcional",
  "g.m6.w": "**Tone UI** (hub offline) · **AG-UI** (barramento)",
  "g.m7.d": "IM / E-mail e nativo",
  "g.m7.t":
    "`8` compiladores de cartões IM/E-mail (Feishu, Slack, Email…) + pacotes nativos `59` SwiftUI / Compose / WXSS",
  "g.m7.o": "Web React e Vue",
  "g.m7.v": "Web React e renderizadores personalizados",
  "g.m7.a": "Web, Angular e referência Flutter",
  "g.m7.u": "SDKs de transporte multilíngues (sem UI)",
  "g.c0.t": "Workspaces de IA em produção que precisam de uma UI real de 59 componentes",
  "g.c0.d":
    "Zero desvio visual entre gráficos, KPIs, formulários, diffs e aprovações, com contraste WCAG AA Light/Dark e segurança de entrada `dirtyPaths`.",
  "g.c1.t": "GenUI para ambientes isolados, com privacidade estrita ou auditoria corporativa",
  "g.c1.d":
    "`ToneGenUIDevtools` 100% offline (zero CDN, zero `postinstall`, zero telemetria), endurecimento de protótipos/URL/ReDoS e HITL `destructive` fail-closed.",
  "g.c2.t": "Uma única especificação declarativa para Web, 8 canais IM/E-mail e nativo",
  "g.c2.d":
    "Compile `ToneSpec` para Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email, além de SwiftUI, Jetpack Compose e Mini Program.",
  "g.c3.t": "Interoperabilidade multiprotocolo com propriedade do código-fonte e zero lock-in",
  "g.c3.d":
    "Instale apenas as fatias do registry estático de que precisa (`core`, `openui`, `protocols`, `channels`, `devtools`) para integrar OpenUI, AG-UI e A2UI.",
  "g.a0.t": "A contagem de tokens de saída brutos é sua restrição nº 1",
  "g.a0.d":
    "A DSL posicional do **OpenUI** reduz ~20–35% dos tokens de saída em relação ao JSONL. Use OpenUI diretamente (ou injete os 59 componentes da Tone via `createToneOpenUILibrary`).",
  "g.a1.t": "Design system maduro não-Tone que precisa apenas de uma casca JSON",
  "g.a1.d":
    "Escolha **Vercel json-render** diretamente para trazer seu próprio kit de componentes sem adotar o contrato visual neutro puro do Tone UI.",
  "g.a2.t": "Precisa apenas de um barramento de transporte de eventos Agent-to-UI",
  "g.a2.d":
    "Adote **AG-UI** diretamente para streams LangGraph, Mastra, CrewAI ou ADK; adicione Tone UI apenas se também quiser renderização restrita.",
  "g.a3.t": "Especificação de protocolo neutra entre organizações para agentes não confiáveis",
  "g.a3.d":
    "Padronize as fronteiras externas em **Google A2UI v1.0** (opcionalmente combinando `createToneA2UIAdapter` do Tone UI no host).",
};

export default dict;
