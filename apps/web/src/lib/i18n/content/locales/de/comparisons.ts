import type { ContentDictionary } from "../../../content-engine";

const dict: ContentDictionary = {
  "s.none": "Keine",
  "s.noneBuiltIn": "Nicht integriert",
  "u.docGenui":
    "OpenUI vs. Google A2UI vs. AG-UI vs. Vercel json-render — Vergleich generativer UI | Tone UI",
  "u.docDs": "Base UI vs. Radix UI & shadcn/ui — Vergleich von React-19-Designsystemen | Tone UI",
  "u.tabDs": "Designsysteme",
  "u.tabGenui": "Generative UI",
  "u.h1Genui": "OpenUI im Vergleich zu Google A2UI, AG-UI, json-render & Tone UI",
  "u.h1Ds": "Base UI vs. Radix UI, shadcn/ui & Tone UI",
  "u.switchTrack": "Vergleichsstrecke wechseln",
  "u.layers": "Architekturelle Schichten",
  "u.matrix": "Funktionsmatrix",
  "u.dim": "Kriterium",
  "u.stronger": "Hier stärker",
  "u.choose": "Tone UI wählen",
  "u.avoid": "Andere Lösung wählen",
  "u.footer":
    "Verifiziert am {VERIFIED_DATE} · Von den Tone-UI-Maintainern anhand öffentlicher Upstream-Repos verfasst; Links von Drittanbietern dienen nur zur Gegenprüfung.",
  "d.l0.r": "Headless-Primitives",
  "d.l0.p":
    "Unstyled, barrierefreie React-19-Primitives (`@base-ui/react`, `render`-Prop) von MUI. Die React-19-Ebene von Tone UI baut direkt darauf auf.",
  "d.l1.r": "Traditionelle ungestylte Primitives",
  "d.l1.p":
    "Etablierte ungestylte React-Primitives (`@radix-ui/*`, `asChild`-Slot-Muster) mit breiter Bestandsbasis. Tone UI hat null `@radix-ui/*`-Abhängigkeiten.",
  "d.l2.r": "Quellcode-Kopie & Registry",
  "d.l2.p":
    "Größtes Copy-Paste-Ökosystem für React-Komponenten und offenes Registry-Protokoll (unterstützt Radix & Base UI). Tone UI nutzt dessen Distributionsprotokoll direkt.",
  "d.l3.r": "Art-Direction- & Feinschliff-Skill",
  "d.l3.p":
    "`Oil UI` erkundet 0→1 divergente Art-Directions (3-Wege-Vergleich); `Impeccable` bietet 24 stilunabhängige Feinschliff-Befehle + CI-SARIF. Ergänzt ein festes Markensystem.",
  "d.l4.r": "Markensystem + AI-Skill",
  "d.l4.p":
    "Rein statisches Brand House mit einer Charta (Reines Architektur-Neutral #ffffff/#0a0a0b, OKLCH, Apple G² superellipse(1.75)/(1.06), 11 Designprinzipien), aus einem TS-Schema kompiliert zu React 19, Vue 3, Vanilla, 6 nativen Brücken, GenUI & Offline-Auditor.",
  "d.m0.d": "Architektonische Rolle",
  "d.m0.t": "Vollständiges Brand House + Multi-Stack-UI + AI-Skill & Auditor",
  "d.m0.p": "Nur ungestylte, barrierefreie React-Verhaltensprimitives",
  "d.m0.s": "Copy-Paste-Tailwind-Komponenten + Registry-Protokoll",
  "d.m0.k": "Framework-agnostische Art-Direction (`Oil UI`) & Feinschliff (`Impeccable`)",
  "d.m0.w": "Unterschiedliche Ebenen",
  "d.m1.d": "Primitives & React 19",
  "d.m1.t": "React 19 auf Basis von `@base-ui/react` (`render`-Prop, null `@radix-ui/*`)",
  "d.m1.p": "Base UI: modernes `render`-Prop · Radix: ausgereiftes `asChild`-Ökosystem",
  "d.m1.s": "Unterstützt Radix UI und Base UI über Registry",
  "d.m1.k": "Entfällt (nur Regeln & Prompts, keine Laufzeit-Primitives)",
  "d.m1.w": "**Base UI** (modern) / **Radix** (Bestand)",
  "d.m2.d": "Freiheit ohne Markenbindung",
  "d.m2.t":
    "Gering — erzwingt Reines Neutral 90/9/1, `400/500/600`-Schriftstärken & Glas nur für Overlays",
  "d.m2.p": "Maximal — keinerlei vorgegebenes Styling",
  "d.m2.s": "Hoch — beliebiges Tailwind-Theming",
  "d.m2.k": "Am höchsten (`Oil UI` eigene Welten; `Impeccable` passt sich jeder Palette an)",
  "d.m3.d": "Ökosystem & Blöcke",
  "d.m3.t":
    "Wachsend (`223` React-Elemente, `116` UI-Primitive, `38` Vue-UI-SFCs / `43` Elemente, `10` Blöcke)",
  "d.m3.p": "MUI-getragenes Base UI; großes Radix-Bestandsökosystem",
  "d.m3.s": "Größter Drittanbieter-Registry- & Block-Marktplatz in React",
  "d.m3.k": "`141` Oil-UI-Galeriebeispiele; `24` Impeccable-Befehle",
  "d.m4.d": "0→1-Art-Direction & freies Polieren",
  "d.m4.t": "Eine ruhige Charta; `tone.mjs compare` vergleicht Presets & Vorher/Nachher",
  "d.m4.s": "Vorschau der Farbpresets",
  "d.m4.k": "`Oil UI` 3-Wege-Vergleichsseite · `Impeccable` `detect --sarif` in jedem Projekt",
  "d.m5.d": "Multi-Stack- & native Parität",
  "d.m5.t": "Ein TS-Schema → React 19, Vue 3, Vanilla, Svelte 5, SwiftUI, Compose, WXSS",
  "d.m5.p": "Nur React",
  "d.m5.s": "React-zentriert (separate Community-Ports für Vue/Svelte)",
  "d.m5.k": "Framework-unabhängiges Markdown & CLI",
  "d.m6.d": "Statische & Echtbrowser-QA",
  "d.m6.t":
    "Statische, visuelle und Motion-Prüfgates, Playwright-freies CDP `tone.mjs` & `tone-inspector.js`",
  "d.m6.k": "`Oil UI` CDP `shoot.mjs` + Blind-Review · `Impeccable` gerendertes `detect`",
  "d.m6.w": "**Tone UI / Oil UI** (je nach Umfang)",
  "d.m7.d": "AI-Retrieval & GenUI",
  "d.m7.t":
    "L0–L3-Dokumentation (`start.md`, `retrieval-map.json`), 3-Dateien-Blind-Review, `tone.mjs handoff`, `@tone-ui/sdk`, `59`-Komponenten-`@tone-ui/json-render`",
  "d.m7.p": "Doku / `llms.txt`",
  "d.m7.s": "`llms.txt` & MCP-Registry",
  "d.m7.k": "Markdown-Referenzen & Befehle bei Bedarf",
  "d.c0.t": "Langfristige SaaS-Workbenches, Dokumentation und AI Studios",
  "d.c0.d":
    "Visuelle Handwerkskunst über Monate ruhig und konsistent halten – über React 19, Vue 3, Vanilla HTML und natives Mobile hinweg aus einem driftfreien TS-Schema.",
  "d.c1.t": "KI-gestützte Builds und repo-weite Migrationen mit harter QA",
  "d.c1.d":
    "`tone.mjs scan/fix/audit/verify` mit 3-Dateien-Blind-Review-Isolation kombinieren (`review-dispatch` → `critic`), damit Coding-Agents nicht ihre eigene Ausgabe bewerten.",
  "d.c2.t": "Eingeschränkte Generative UI im selben visuellen System",
  "d.c2.d":
    "`59` freigegebene echte Komponenten, HITL-Freigaben, WebMCP und 8 IM/E-Mail-Compiler nutzen, ohne ein zweites UI-Kit zu pflegen.",
  "d.c3.t": "Zweisprachige EN- + CJK-Produkte out of the box",
  "d.c3.d":
    "Selbst gehostete MiSans VF / HarmonyOS Sans / OPPO Sans kombiniert mit Instrument Sans, Inter `opsz` und kalibriertem CJK-Tracking.",
  "d.a0.t": "Einmalige Marketingkampagnen mit eigenständiger Art-Direction",
  "d.a0.d":
    "Tone UI fixiert reines Neutral `90/9/1` und verbietet dekoratives Karten-Glas. Für divergente Ästhetik **Oil UI** oder freies Tailwind nutzen.",
  "d.a1.t": "Bestehendes eigenes Markensystem, das nur ungestylte Primitives braucht",
  "d.a1.d":
    "`@base-ui/react` direkt installieren (oder `@radix-ui/*` behalten), statt gegen die Token-Charta von Tone UI zu arbeiten.",
  "d.a2.t": "Maximale Auswahl an Community-Marketing-Templates",
  "d.a2.d":
    "**shadcn/ui** hat das weiteste Ökosystem an fertigen Community-Blöcken und unbegrenztes Tailwind-Theming.",
  "d.a3.t": "Nachpolieren einer bestehenden Nicht-Tone-App mit SARIF-CI-Gates",
  "d.a3.d":
    "Die 24 statischen Regeln von Tone UI prüfen die Einhaltung von `--tone-*`. Für stilagnostische Befehle oder SARIF-Ausgaben in beliebigen Codebases **Impeccable** wählen.",
  "g.l0.r": "Positionsargument-DSL + Laufzeit",
  "g.l0.p":
    "Die Positionsargument-DSL `OpenUI Lang` von Thesys spart ca. 20–35 % rohe Output-Token. Tone UI liefert 4-Schichten-OpenUI-Brücken ohne harte Abhängigkeiten.",
  "g.l1.r": "Vertrauensübergreifendes Multi-Agent-Protokoll",
  "g.l1.p":
    "Deklarative Wire-Protokoll-Spezifikation für Multi-Agent über Vertrauensgrenzen hinweg, ohne produktionsreifes visuelles System; Tone UI exportiert nativ ein Verzeichnis und adaptiert bidirektional.",
  "g.l2.r": "Agent-Event-Transportschicht",
  "g.l2.p":
    "Nutzlastunabhängiger SSE-Event-Bus (`TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`) für LangGraph, Mastra, CrewAI & ADK. Orthogonal zu Renderern.",
  "g.l3.r": "Minimaler JSON-Renderer",
  "g.l3.p":
    "Designsystem-agnostischer Flat-Element-Map- + RFC-6902-JSONL-Renderer mit der größten npm-Verbreitung im JSON-Rendering. Eigenes UI-Kit mitbringen.",
  "g.l4.r": "Marken-GenUI + Protokoll-Hub",
  "g.l4.p":
    "`@tone-ui/json-render` kombiniert `59` echte Brand-House-Komponenten mit `dirtyPaths`, Repair-Streams, WebMCP, Offline-DevTools, OpenUI/A2UI/AG-UI-Brücken & `8` IM/E-Mail-Compilern.",
  "g.m0.d": "Architektonische Ebene",
  "g.m0.t": "Brand-House-UI + GenUI-Laufzeit + Protokoll-/Kanal-Hub",
  "g.m0.o": "Positionsargument-DSL + React/Vue-Laufzeit",
  "g.m0.v": "JSON-Spec-Renderer mit eigenen Komponenten",
  "g.m0.a": "Vertrauensübergreifende Wire-Spezifikation für Multi-Agenten",
  "g.m0.u": "Agent-to-UI-SSE-Transportbus",
  "g.m0.w": "Orthogonale Schichten",
  "g.m1.d": "Wire-Format & Dekodierung",
  "g.m1.t": "Flat Map + RFC 6902 JSONL + Zod JSON Schema + kompakter TS-Prompt",
  "g.m1.o": "Eigenes positionsbasiertes DSL (`OpenUI Lang`)",
  "g.m1.a": "A2UI v1.0 JSONL-Envelope + Draft-2020-12-Schema",
  "g.m1.u": "Typisierte SSE-Events (trägt beliebige Payloads)",
  "g.m1.w": "**Tone / Vercel / A2UI** (natives JSON Schema-Decoding)",
  "g.m2.d": "Rohe Ausgabe-Tokens",
  "g.m2.t": "Kompakter TS-Prompt (-68 % Input); Standard-Ausgabe als minifiziertes JSONL",
  "g.m2.o": "Lässt wiederholte Schlüssel weg — ca. 20–35 % weniger Ausgabe-Tokens",
  "g.m2.v": "Standard-minifizierte JSONL-Patches",
  "g.m2.a": "Strukturierte JSONL-Hülle (explizite Schlüssel)",
  "g.m2.u": "Nur SSE-Event-Framing-Overhead",
  "g.m2.w": "**OpenUI** (-20–35 % Output)",
  "g.m3.d": "Ökosystem-Verbreitung",
  "g.m3.t": "Neuere, rein statische `{TONE_UI_DISPLAY_VERSION}`-Modul-Registry",
  "g.m3.o": "Schnell wachsendes OSS + Thesys-Tooling",
  "g.m3.v": "Größte npm-Reichweite im JSON-Rendering",
  "g.m3.a": "Google A2A / ADK-Arbeitsgruppe",
  "g.m3.u": "Breiteste Verbreitung in Agenten-Frameworks",
  "g.m3.w": "**Vercel** (Rendering) · **AG-UI** (Transport)",
  "g.m4.d": "Integriertes UI-System",
  "g.m4.t": "`59` React 19 + `38` Vue-UI-SFCs + AA-Tokens in reinem Neutral",
  "g.m4.o": "Voreingestelltes `openui-ui`-Kit oder eigene Komponenten",
  "g.m4.v": "Keines integriert (eigenes Designsystem)",
  "g.m4.a": "Nur Referenz-Widgets",
  "g.m4.u": "Keines (nur Transport)",
  "g.m5.d": "Streaming & Sicherheit",
  "g.m5.t":
    "`lastValidChildren`, `dirtyPaths`, Reparatur-Stream, URL/ReDoS-Schutz, fail-closed `destructive`-HITL",
  "g.m5.o": "Inkrementeller Parser + `pristine`-Formularzustand",
  "g.m5.v": "Inkrementelles JSONL + Zod-Validierung",
  "g.m5.a": "Vertrauensübergreifende Allowlist + isolierte Surfaces",
  "g.m5.u": "Robustes SSE + RFC 6902 `STATE_DELTA`",
  "g.m5.w": "**Tone UI** (Laufzeit) · **A2UI** (Spezifikation)",
  "g.m6.d": "Interoperabilität & DevTools",
  "g.m6.t": "OpenUI 4 Schichten + AG-UI + A2UI + WebMCP + 100 % offline DevTools ohne Telemetrie",
  "g.m6.o": "OpenUI Lang + gehosteter Playground / AG-UI",
  "g.m6.v": "AI-SDK-Integration; kein mitgelieferter Inspector",
  "g.m6.a": "A2A / ADK / AG-UI-Interop; null Telemetrie",
  "g.m6.u": "Universeller Transport + optionales CopilotKit Cloud",
  "g.m6.w": "**Tone UI** (Offline-Hub) · **AG-UI** (Bus)",
  "g.m7.d": "IM / E-Mail & native Apps",
  "g.m7.t":
    "`8` IM/E-Mail-Compiler (Feishu, Slack, E-Mail …) + `59` Komponenten für SwiftUI / Compose / WXSS",
  "g.m7.o": "Web: React & Vue",
  "g.m7.v": "Web-React & benutzerdefinierte Renderer",
  "g.m7.a": "Web-, Angular- & Flutter-Referenz",
  "g.m7.u": "Mehrsprachige Transport-SDKs (ohne UI)",
  "g.c0.t": "Produktive AI-Workspaces mit Bedarf an einer echten 59-Komponenten-UI",
  "g.c0.d":
    "Kein visueller Drift bei Charts, KPIs, Formularen, Diffs und Genehmigungen mit WCAG-AA-Kontrast für Light/Dark und `dirtyPaths`-Eingabeschutz.",
  "g.c1.t": "Air-gapped-, datenschutzstrenge oder unternehmensgeprüfte GenUI",
  "g.c1.d":
    "100 % offline `ToneGenUIDevtools` (kein CDN, kein `postinstall`, keine Telemetrie), Härtung gegen Prototyp-URL/ReDoS und fail-closed `destructive`-HITL.",
  "g.c2.t": "Eine deklarative Spezifikation für Web, 8 IM/E-Mail-Kanäle & native Apps",
  "g.c2.d":
    "Kompiliert `ToneSpec` zu Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, E-Mail sowie SwiftUI, Jetpack Compose & Mini Program.",
  "g.c3.t": "Mehrprotokoll-Interop mit Quellcode-Eigentum & null Lock-in",
  "g.c3.d":
    "Installiere nur die benötigten statischen Registry-Slices (`core`, `openui`, `protocols`, `channels`, `devtools`), um OpenUI, AG-UI & A2UI zu verbinden.",
  "g.a0.t": "Die rohe Ausgabe-Tokenzahl ist deine wichtigste Einschränkung",
  "g.a0.d":
    "**OpenUI**s positionsbasiertes DSL spart ca. 20–35 % Ausgabe-Tokens gegenüber JSONL. Nutze OpenUI direkt (oder binde Tones 59 Komponenten über `createToneOpenUILibrary` ein).",
  "g.a1.t": "Etabliertes Nicht-Tone-Designsystem, das nur eine schlanke JSON-Hülle braucht",
  "g.a1.d":
    "Wähle direkt **Vercel json-render**, um dein eigenes Komponenten-Kit ohne den rein neutralen visuellen Vertrag von Tone UI einzusetzen.",
  "g.a2.t": "Du brauchst nur einen universellen Event-Transportbus von Agenten zum Frontend",
  "g.a2.d":
    "Nutze **AG-UI** direkt für LangGraph-, Mastra-, CrewAI- oder ADK-Streams; ergänze Tone UI nur, wenn du zusätzlich eingeschränkte Darstellung möchtest.",
  "g.a3.t":
    "Neutrale organisationsübergreifende Wire-Spezifikation für nicht vertrauenswürdige Agenten",
  "g.a3.d":
    "Standardisiere externe Grenzen auf **Google A2UI v1.0** (optional Tone UIs `createToneA2UIAdapter` auf Host-Seite).",
};

export default dict;
