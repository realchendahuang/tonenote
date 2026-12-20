import type { ContentDictionary } from "../../../content-engine";

const dict: ContentDictionary = {
  "s.none": "Ninguno",
  "s.noneBuiltIn": "Sin soporte integrado",
  "u.docGenui":
    "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Comparativa de UI generativa | Tone UI",
  "u.docDs":
    "Base UI vs Radix UI y shadcn/ui — Comparativa de sistemas de diseño para React 19 | Tone UI",
  "u.tabDs": "Elección de sistema de diseño",
  "u.tabGenui": "Protocolos de UI generativa",
  "u.h1Genui": "OpenUI vs. Google A2UI, AG-UI, json-render y Tone UI",
  "u.h1Ds": "Base UI vs. Radix UI, shadcn/ui y Tone UI",
  "u.switchTrack": "Cambiar de pista de comparación",
  "u.layers": "Ubicación por capas",
  "u.matrix": "Matriz de capacidades",
  "u.dim": "Dimensión",
  "u.stronger": "Más fuerte en esto",
  "u.choose": "Conviene elegir Tone UI",
  "u.avoid": "Mejor otra solución",
  "u.footer":
    "Verificado el {VERIFIED_DATE} · Escrito por el equipo de Tone UI a partir de los repositorios públicos de cada proyecto; los enlaces de terceros solo sirven para verificación cruzada.",
  "d.l0.r": "Primitivas interactivas sin estilos",
  "d.l0.p":
    "Primitivas React 19 accesibles y sin estilos (`@base-ui/react`, prop `render`) mantenidas por MUI. La capa React 19 de Tone UI se construye directamente sobre ellas.",
  "d.l1.r": "Primitivas sin estilos tradicionales",
  "d.l1.p":
    "Primitivas React sin estilos ya consolidadas (`@radix-ui/*`, patrón de slot `asChild`) con una amplia adopción heredada. Tone UI no tiene ninguna dependencia de `@radix-ui/*`.",
  "d.l2.r": "Copia de código y Registry",
  "d.l2.p":
    "El mayor ecosistema de componentes React para copiar y pegar, y un protocolo Registry abierto (compatible con Radix y Base UI). Tone UI se distribuye mediante shadcn v3 / shadcn-vue.",
  "d.l3.r": "Exploración estética y pulido",
  "d.l3.p":
    "`Oil UI` explora direcciones artísticas divergentes de 0→1 (comparativa de 3 propuestas); `Impeccable` ejecuta 24 comandos de pulido independientes del estilo + CI con SARIF. Complementarios a un sistema de marca fijo.",
  "d.l4.r": "Sistema de marca + skill de IA",
  "d.l4.p":
    "Brand House puramente estático con una única carta de marca (neutro arquitectónico puro #ffffff/#0a0a0b, OKLCH, Apple G² superellipse(1.75)/(1.06), 11 principios de diseño), compilado desde un solo esquema TS a React 19, Vue 3, Vanilla, 6 puentes nativos, GenUI y auditor offline.",
  "d.m0.d": "Rol arquitectónico",
  "d.m0.t": "Brand House completo + UI multi-stack + skill de IA y auditor",
  "d.m0.p": "Solo primitivas de comportamiento React accesibles y sin estilos",
  "d.m0.s": "Componentes Tailwind para copiar y pegar + protocolo Registry",
  "d.m0.k": "Dirección de arte (`Oil UI`) y pulido (`Impeccable`) agnósticos al framework",
  "d.m0.w": "Capas distintas",
  "d.m1.d": "Primitivas y React 19",
  "d.m1.t": "React 19 construido sobre `@base-ui/react` (prop `render`, cero `@radix-ui/*`)",
  "d.m1.p": "Base UI: prop `render` moderna · Radix: ecosistema `asChild` maduro",
  "d.m1.s": "Compatible con Radix UI y Base UI a través de Registry",
  "d.m1.k": "No aplica (guías y prompts, sin primitivas en tiempo de ejecución)",
  "d.m1.w": "**Base UI** (moderno) / **Radix** (heredado)",
  "d.m2.d": "Libertad sin ataduras de marca",
  "d.m2.t":
    "Baja: impone neutro puro 90/9/1, pesos `400/500/600` y glass solo en capas superpuestas",
  "d.m2.p": "Máxima — cero estilos predefinidos, lienzo en blanco",
  "d.m2.s": "Alta: tematización arbitraria con Tailwind",
  "d.m2.k": "Máxima (`Oil UI` crea mundos a medida; `Impeccable` se adapta a cualquier paleta)",
  "d.m3.d": "Ecosistema y bloques listos",
  "d.m3.t":
    "En crecimiento (`223` ítems React, `116` primitivas UI, `38` SFC UI de Vue / `43` ítems, `10` bloques)",
  "d.m3.p": "Base UI con el respaldo de MUI; gran ecosistema heredado de Radix",
  "d.m3.s": "El mayor mercado de Registry y bloques de terceros en React",
  "d.m3.k": "`141` ejemplos en la galería de Oil UI; `24` comandos de Impeccable",
  "d.m4.d": "Exploración de 0→1 y pulido genérico",
  "d.m4.t": "Una única carta serena; `tone.mjs compare` compara presets y antes/después",
  "d.m4.s": "Vista previa de presets de color",
  "d.m4.k":
    "Página de arte divergente con 3 propuestas de `Oil UI` · `detect --sarif` de `Impeccable` en cualquier app",
  "d.m5.d": "Multi-stack y paridad nativa",
  "d.m5.t": "Un solo esquema TS → React 19, Vue 3, Vanilla, Svelte 5, SwiftUI, Compose, WXSS",
  "d.m5.p": "Solo React",
  "d.m5.s": "Orientado a React (adaptaciones comunitarias separadas para Vue y Svelte)",
  "d.m5.k": "Markdown y CLI independientes del framework",
  "d.m6.d": "Control de calidad estático y en navegador real",
  "d.m6.t":
    "Controles estáticos / visuales / de movimiento; `tone.mjs` y `tone-inspector.js` con CDP sin Playwright",
  "d.m6.k":
    "Captura CDP `shoot.mjs` y revisión a ciegas en `Oil UI` · `detect` renderizado de `Impeccable`",
  "d.m6.w": "**Tone UI / Oil UI** (según el alcance)",
  "d.m7.d": "Divulgación progresiva para IA y GenUI",
  "d.m7.t":
    "Documentación L0–L3 (`start.md`, `retrieval-map.json`), revisión a ciegas de 3 archivos, `tone.mjs handoff`, `@tone-ui/sdk` y `@tone-ui/json-render` con `59` componentes",
  "d.m7.p": "Documentación / `llms.txt`",
  "d.m7.s": "`llms.txt` y registry MCP",
  "d.m7.k": "Referencias Markdown y comandos bajo demanda",
  "d.c0.t": "Bancos de trabajo SaaS de larga vida, documentación colaborativa y AI Studios",
  "d.c0.d":
    "Mantener el oficio visual sereno y coherente durante meses en React 19, Vue 3, Vanilla HTML y móvil nativo desde un único esquema TS sin deriva.",
  "d.c1.t": "Desarrollos asistidos por IA y migraciones de todo el repo con QA estricto",
  "d.c1.d":
    "Combina `tone.mjs scan/fix/audit/verify` con el aislamiento de la revisión a ciegas de 3 archivos (`review-dispatch` → `critic`) para que los agentes de código no puedan calificar su propio trabajo.",
  "d.c2.t": "UI generativa acotada dentro del mismo sistema visual",
  "d.c2.d":
    "Reutiliza `59` componentes reales de la lista blanca, aprobaciones HITL, WebMCP y 8 compiladores de IM/email sin mantener un segundo kit de UI.",
  "d.c3.t": "Tipografía autohospedada bilingüe EN + CJK lista para usar",
  "d.c3.d":
    "Presets autohospedados de MiSans VF / HarmonyOS Sans / OPPO Sans junto a Instrument Sans, Inter `opsz` y tracking CJK calibrado.",
  "d.a0.t": "Campañas de marketing puntuales que requieren estilos artísticos distintos",
  "d.a0.d":
    "Tone UI fija el neutro puro `90/9/1` y prohíbe el glass decorativo en tarjetas. Usa **Oil UI** o Tailwind libre para estéticas divergentes.",
  "d.a1.t": "Marca propia ya existente que solo necesita primitivas sin estilos",
  "d.a1.d":
    "Instala `@base-ui/react` directamente (o mantén `@radix-ui/*`) en lugar de pelearte con la carta de tokens de Tone UI.",
  "d.a2.t": "El mayor mercado de plantillas de marketing de la comunidad",
  "d.a2.d":
    "**shadcn/ui** ofrece el ecosistema más amplio de bloques comunitarios listos para usar y tematización Tailwind sin restricciones.",
  "d.a3.t": "Pulir una app heredada ajena a Tone con puertas CI SARIF",
  "d.a3.d":
    "Las 24 reglas estáticas de Tone UI verifican el cumplimiento de `--tone-*`. Para comandos agnósticos al estilo o salida SARIF en cualquier base de código, elige **Impeccable**.",
  "g.l0.r": "DSL posicional + runtime",
  "g.l0.p":
    "`OpenUI Lang`, el DSL de argumentos posicionales de Thesys, recorta un ~20–35 % de tokens de salida en bruto. Tone UI incluye puentes OpenUI de 4 capas sin dependencias duras.",
  "g.l1.r": "Protocolo entre agentes de distinta confianza",
  "g.l1.p":
    "Sobre JSONL declarativo multiagente (`createSurface`, `updateComponents`, `userAction`) para agentes remotos no confiables. Tone UI habla A2UI en ambos sentidos.",
  "g.l2.r": "Capa de transporte de eventos de agentes",
  "g.l2.p":
    "Bus de eventos SSE independiente del payload (`TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`) entre LangGraph, Mastra, CrewAI y ADK. Ortogonal a los renderizadores.",
  "g.l3.r": "Renderizador JSON minimalista",
  "g.l3.p":
    "Flat Element Map más renderizador JSONL RFC 6902 agnóstico al sistema de diseño, con la mayor huella en npm dentro del renderizado JSON. Trae tu propio kit de UI.",
  "g.l4.r": "GenUI de marca + hub de protocolos",
  "g.l4.p":
    "`@tone-ui/json-render` combina `59` componentes reales del Brand House con `dirtyPaths`, flujos de reparación, WebMCP, DevTools offline, puentes OpenUI/A2UI/AG-UI y `8` compiladores de IM/email.",
  "g.m0.d": "Capa arquitectónica",
  "g.m0.t": "UI del Brand House + runtime GenUI + hub de protocolos/canales",
  "g.m0.o": "DSL posicional + runtime React/Vue",
  "g.m0.v": "Renderizador de especificaciones JSON con componentes propios",
  "g.m0.a": "Especificación de protocolo entre agentes con confianza cruzada",
  "g.m0.u": "Bus de transporte SSE de agente a UI",
  "g.m0.w": "Capas ortogonales",
  "g.m1.d": "Formato de cable y decodificación",
  "g.m1.t": "Flat Map + RFC 6902 JSONL + JSON Schema nativo + prompt TS compacto",
  "g.m1.o": "DSL posicional personalizado (`OpenUI Lang`)",
  "g.m1.a": "A2UI v1.0 JSONL + Schema Draft 2020-12",
  "g.m1.u": "Eventos SSE tipados (admiten cualquier carga útil)",
  "g.m1.w": "**Tone / Vercel / A2UI** (decodificación restringida JSON Schema)",
  "g.m2.d": "Tokens de salida en bruto",
  "g.m2.t": "Prompt TS compacto (~68 % menos entrada); salida JSONL compacta estándar",
  "g.m2.o": "Omite claves repetidas: ~20–35 % menos tokens de salida",
  "g.m2.v": "Parches JSONL compactos estándar",
  "g.m2.a": "Sobre JSONL estructurado (claves explícitas)",
  "g.m2.u": "Solo la sobrecarga del marco de eventos SSE",
  "g.m2.w": "**OpenUI** (20–35 % menos salida)",
  "g.m3.d": "Adopción del ecosistema",
  "g.m3.t": "Registry estático modular shadcn `{TONE_UI_DISPLAY_VERSION}` más reciente",
  "g.m3.o": "OSS en rápido crecimiento + herramientas de Thesys",
  "g.m3.v": "Mayor huella en npm dentro del renderizado JSON",
  "g.m3.a": "Grupo de trabajo Google A2A / ADK",
  "g.m3.u": "La adopción más amplia entre frameworks de agentes",
  "g.m3.w": "**Vercel** (renderizado) · **AG-UI** (transporte)",
  "g.m4.d": "Sistema de UI integrado",
  "g.m4.t": "`59` React 19 + `38` SFC UI de Vue + tokens AA neutro puro",
  "g.m4.o": "Kit predefinido `openui-ui` o componentes propios",
  "g.m4.v": "Ninguno integrado (trae tu propio sistema de diseño)",
  "g.m4.a": "Solo widgets de referencia",
  "g.m4.u": "Ninguno (solo transporte)",
  "g.m5.d": "Streaming y seguridad",
  "g.m5.t":
    "`lastValidChildren`, `dirtyPaths`, reparación en streaming, bloqueo de URL/ReDoS y aprobación humana para `destructive`",
  "g.m5.o": "Parser incremental + estado de formulario `pristine`",
  "g.m5.v": "JSONL incremental + validación Zod",
  "g.m5.a": "Lista de permitidos entre dominios de confianza + superficies aisladas",
  "g.m5.u": "SSE resiliente + sincronización `STATE_DELTA`",
  "g.m5.w": "**Tone UI** (protección de extremo a extremo) · **A2UI** (protocolo)",
  "g.m6.d": "Interoperabilidad y DevTools",
  "g.m6.t": "OpenUI 4 capas + AG-UI + A2UI + WebMCP + DevTools 100 % offline sin telemetría",
  "g.m6.o": "OpenUI Lang + playground en línea / AG-UI",
  "g.m6.v": "Integración con AI SDK; sin inspector integrado",
  "g.m6.a": "Interoperabilidad A2A / ADK / AG-UI; cero telemetría",
  "g.m6.u": "Transporte universal + CopilotKit Cloud opcional",
  "g.m6.w": "**Tone UI** (centro offline) · **AG-UI** (bus)",
  "g.m7.d": "Canales múltiples y móvil nativo",
  "g.m7.t":
    "`8` compiladores de tarjetas IM/email + paquetes de `59` componentes nativos para las tres plataformas",
  "g.m7.o": "Web React y Vue",
  "g.m7.v": "Web React y renderizadores personalizados",
  "g.m7.a": "Referencia para Web / Angular / Flutter",
  "g.m7.u": "SDK de transporte en varios lenguajes (sin UI)",
  "g.c0.t": "Espacios de trabajo de IA en producción que necesitan 59 componentes listos para usar",
  "g.c0.d":
    "Gráficos, KPI, formularios, diffs y tarjetas de aprobación comparten una única fuente de tokens sin desviación visual, con contraste AA en modo claro y oscuro y protección de entrada `dirtyPaths`.",
  "g.c1.t":
    "Entornos de intranet corporativa y gubernamental, cero telemetría y auditorías de seguridad estrictas",
  "g.c1.d":
    "`ToneGenUIDevtools` 100 % offline (cero CDN, cero `postinstall`, cero telemetría), bloqueo estricto de URL/ReDoS y compuerta de aprobación humana para `destructive`.",
  "g.c2.t": "Una sola spec llega a la vez a Web, 8 canales IM/email y las tres plataformas nativas",
  "g.c2.d":
    "Compila un mismo `ToneSpec` en tarjetas con actualización in situ para Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram y Email, además de SwiftUI, Jetpack Compose y Mini Program.",
  "g.c3.t":
    "Interoperabilidad multiprotocolo con código fuente propio y sin dependencia de proveedor",
  "g.c3.d":
    "Instala solo las porciones estáticas del registry que necesites (`core`, `openui`, `protocols`, `channels`, `devtools`), sin ataduras a pasarelas propietarias.",
  "g.a0.t": "Comprimir al máximo los tokens de salida del modelo es la prioridad número uno",
  "g.a0.d":
    "El DSL posicional de **OpenUI** reduce ~20–35 % los tokens de salida frente a JSONL. Usa OpenUI directamente (o inyecta los 59 componentes de Tone con `createToneOpenUILibrary`).",
  "g.a1.t":
    "Ya tienes un sistema de diseño maduro ajeno a Tone y solo necesitas un cascarón JSON mínimo",
  "g.a1.d":
    "Elige **Vercel json-render** directamente para conectar tu propia biblioteca de componentes sin adoptar el contrato visual neutro puro de Tone UI.",
  "g.a2.t":
    "Solo necesitas un canal de transporte de eventos entre el backend de agentes y el frontend",
  "g.a2.d":
    "Usa **AG-UI** directamente para flujos de LangGraph, Mastra, CrewAI o ADK; añade Tone UI solo si también quieres renderizado con restricciones.",
  "g.a3.t": "Protocolo neutral entre organizaciones para agentes no confiables",
  "g.a3.d":
    "Estandariza los límites externos con **Google A2UI v1.0** (opcionalmente emparejando `createToneA2UIAdapter` de Tone UI en el lado del host).",
};

export default dict;
