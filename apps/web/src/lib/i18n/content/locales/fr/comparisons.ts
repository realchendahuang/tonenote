import type { ContentDictionary } from "../../../content-engine";

const dict: ContentDictionary = {
  "s.none": "Aucun",
  "s.noneBuiltIn": "Aucun intégré",
  "u.docGenui":
    "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Comparaison des interfaces génératives | Tone UI",
  "u.docDs": "Base UI vs Radix UI et shadcn/ui — Comparaison des design systems React 19 | Tone UI",
  "u.tabDs": "Design systems",
  "u.tabGenui": "UI générative",
  "u.h1Genui": "OpenUI vs Google A2UI, AG-UI, json-render et Tone UI",
  "u.h1Ds": "Base UI vs Radix UI, shadcn/ui et Tone UI",
  "u.switchTrack": "Changer de piste de comparaison",
  "u.layers": "Couches architecturales",
  "u.matrix": "Matrice de capacités",
  "u.dim": "Critère",
  "u.stronger": "Plus fort",
  "u.choose": "Choisir Tone UI",
  "u.avoid": "Choisir une autre solution",
  "u.footer":
    "Vérifié le {VERIFIED_DATE} · Rédigé par les mainteneurs de Tone UI à partir des dépôts publics amont ; les liens tiers servent uniquement au recoupement.",
  "d.l0.r": "Primitives headless",
  "d.l0.p":
    "Primitives React 19 sans style et accessibles (`@base-ui/react`, prop `render`) par MUI. La couche React 19 de Tone UI repose directement dessus.",
  "d.l1.r": "Primitives headless",
  "d.l1.p":
    "Primitives React sans style établies (`@radix-ui/*`, motif de slot `asChild`) bénéficiant d'une large adoption héritée. Tone UI n'a aucune dépendance `@radix-ui/*`.",
  "d.l2.r": "Registry et blocs",
  "d.l2.p":
    "Le plus grand écosystème de composants React copier-coller et le protocole Registry ouvert (prend en charge Radix et Base UI). Tone UI distribue via shadcn v3 / shadcn-vue.",
  "d.l3.r": "Direction artistique et finition",
  "d.l3.p":
    "`Oil UI` explore les directions artistiques de 0→1 (comparaison à 3 volets) ; `Impeccable` propose 24 commandes de finition agnostiques du style + SARIF en CI. Complémentaire d'un système de marque figé.",
  "d.l4.r": "Système de marque + Skill IA",
  "d.l4.p":
    "Brand House purement statique à charte unique (neutre architectural pur #ffffff/#0a0a0b, OKLCH, Apple G² superellipse(1.75)/(1.06), 11 principes de design) compilé depuis un seul schéma TS vers React 19, Vue 3, Vanilla, 6 ponts natifs, GenUI et auditeur hors ligne.",
  "d.m0.d": "Positionnement architectural",
  "d.m0.t": "Système de design de marque complet + composants multi-stacks + Skill IA et auditeur",
  "d.m0.p": "Uniquement des primitives de comportement React accessibles sans style",
  "d.m0.s": "Composants Tailwind à copier-coller + protocole Registry",
  "d.m0.k": "Direction artistique (`Oil UI`) et finition (`Impeccable`) agnostiques du framework",
  "d.m0.w": "Couches différentes",
  "d.m1.d": "Primitives et React 19",
  "d.m1.t": "React 19 basé sur `@base-ui/react` (prop `render`, zéro `@radix-ui/*`)",
  "d.m1.p": "Base UI : prop `render` moderne · Radix : écosystème mature `asChild`",
  "d.m1.s": "Prend en charge les styles Radix UI et Base UI via le Registry",
  "d.m1.k": "N/A (guides et prompts, aucune primitive d'exécution)",
  "d.m1.w": "**Base UI** (moderne) / **Radix** (hérité)",
  "d.m2.d": "Liberté sans accroche de marque",
  "d.m2.t":
    "Faible — impose un neutre pur 90/9/1, les graisses `400/500/600` et le verre réservé aux surcouches",
  "d.m2.p": "Maximale — aucun style intégré",
  "d.m2.s": "Élevée — thème Tailwind arbitraire",
  "d.m2.k":
    "Maximale (`Oil UI` crée des univers sur mesure ; `Impeccable` s'adapte à toute palette)",
  "d.m3.d": "Écosystème et blocs",
  "d.m3.t":
    "En croissance (`223` éléments React, `116` primitives UI, `38` SFC UI Vue / `43` éléments, `10` blocs)",
  "d.m3.p": "Base UI soutenu par MUI ; vaste écosystème Radix hérité",
  "d.m3.s": "Le plus grand Registry tiers et marché de blocs en React",
  "d.m3.k": "`141` exemples dans la galerie Oil UI ; `24` commandes Impeccable",
  "d.m4.d": "Direction artistique 0→1 et finition universelle",
  "d.m4.t":
    "Charte unique et sobre ; `tone.mjs compare` compare les préréglages et les avant/après",
  "d.m4.s": "Aperçu des préréglages de thème",
  "d.m4.k":
    "Page d'art à 3 directions divergentes `Oil UI` · `detect --sarif` d'`Impeccable` sur n'importe quelle app",
  "d.m5.d": "Parité multi-stacks et natif",
  "d.m5.t": "Un seul schéma TS → React 19, Vue 3, Vanilla, Svelte 5, SwiftUI, Compose, WXSS",
  "d.m5.p": "React uniquement",
  "d.m5.s": "React d'abord (portages communautaires Vue/Svelte séparés)",
  "d.m5.k": "Markdown et CLI indépendants du framework",
  "d.m6.d": "QA statique et en navigateur réel",
  "d.m6.t":
    "Portes d'audit statique / visuel / mouvement, `tone.mjs` et `tone-inspector.js` CDP sans Playwright",
  "d.m6.k": "`shoot.mjs` CDP d'`Oil UI` + revue à l'aveugle · `detect` rendu d'`Impeccable`",
  "d.m6.w": "**Tone UI / Oil UI** (selon le périmètre)",
  "d.m7.d": "Récupération IA et GenUI",
  "d.m7.t":
    "Docs L0–L3 (`start.md`, `retrieval-map.json`), revue à l'aveugle en 3 fichiers, `tone.mjs handoff`, `@tone-ui/sdk`, `@tone-ui/json-render` à `59` composants",
  "d.m7.p": "Documentation / `llms.txt`",
  "d.m7.s": "`llms.txt` et registre MCP",
  "d.m7.k": "Références Markdown et commandes à la demande",
  "d.c0.t": "Ateliers SaaS durables, docs et AI Studios",
  "d.c0.d":
    "Garder un artisanat visuel sobre et cohérent pendant des mois sur React 19, Vue 3, Vanilla HTML et mobile natif depuis un seul schéma TS sans dérive.",
  "d.c1.t": "Builds assistés par IA et migrations à l'échelle du dépôt avec QA stricte",
  "d.c1.d":
    "Associer `tone.mjs scan/fix/audit/verify` à l'isolation par revue à l'aveugle en 3 fichiers (`review-dispatch` → `critic`) pour que les agents de code ne puissent pas noter leur propre production.",
  "d.c2.t": "UI générative contrainte dans le même système visuel",
  "d.c2.d":
    "Réutiliser `59` vrais composants sur liste blanche, approbations humaines (HITL), WebMCP et 8 compilateurs IM/Email sans maintenir un second kit UI.",
  "d.c3.t": "Produits bilingues EN + CJK prêts à l'emploi",
  "d.c3.d":
    "MiSans VF / HarmonyOS Sans / OPPO Sans auto-hébergés associés à Instrument Sans, Inter `opsz` et interlettrage CJK calibré.",
  "d.a0.t": "Campagnes marketing ponctuelles nécessitant des styles artistiques distincts",
  "d.a0.d":
    "Tone UI verrouille le neutre pur `90/9/1` et interdit le verre décoratif sur les cartes. Utilisez **Oil UI** ou Tailwind libre pour des esthétiques divergentes.",
  "d.a1.t": "Marque propriétaire existante n'ayant besoin que de primitives sans style",
  "d.a1.d":
    "Installez directement `@base-ui/react` (ou conservez `@radix-ui/*`) plutôt que de lutter contre la charte de tokens de Tone UI.",
  "d.a2.t": "Marché maximal de modèles marketing communautaires",
  "d.a2.d":
    "**shadcn/ui** dispose du plus vaste écosystème de blocs communautaires prêts à l'emploi et d'un thème Tailwind sans restriction.",
  "d.a3.t": "Peaufinage d'une app héritée hors Tone avec garde-fous SARIF en CI",
  "d.a3.d":
    "Les 24 règles statiques de Tone UI vérifient la conformité `--tone-*`. Pour des commandes agnostiques ou une sortie SARIF sur des bases de code arbitraires, choisissez **Impeccable**.",
  "g.l0.r": "Runtime DSL à arguments positionnels",
  "g.l0.p":
    "Le DSL à arguments positionnels `OpenUI Lang` de Thesys réduit d'environ 20 à 35 % les tokens de sortie bruts. Tone UI fournit 4 ponts OpenUI en couches sans dépendance forte.",
  "g.l1.r": "Protocole inter-agents entre domaines de confiance",
  "g.l1.p":
    "Enveloppe JSONL déclarative multi-agents (`createSurface`, `updateComponents`, `userAction`) pour agents distants non fiables. Tone UI parle A2UI de façon bidirectionnelle.",
  "g.l2.r": "Couche de transport d'événements",
  "g.l2.p":
    "Bus d'événements SSE agnostique de la charge utile (`TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`) couvrant LangGraph, Mastra, CrewAI et ADK. Orthogonal aux moteurs de rendu.",
  "g.l3.r": "Moteur de rendu JSON minimal",
  "g.l3.p":
    "Flat Element Map agnostique du système de design + moteur JSONL RFC 6902 à la plus grande empreinte npm du rendu JSON. Apportez votre propre kit UI.",
  "g.l4.r": "GenUI de marque + hub de protocoles",
  "g.l4.p":
    "`@tone-ui/json-render` associe `59` vrais composants Brand House à `dirtyPaths`, aux flux de réparation, WebMCP, DevTools hors ligne, aux ponts OpenUI/A2UI/AG-UI et à `8` compilateurs IM/Email.",
  "g.m0.d": "Couche architecturale",
  "g.m0.t": "UI Brand House + runtime GenUI + hub protocoles/canaux",
  "g.m0.o": "DSL à arguments positionnels + runtime React/Vue",
  "g.m0.v": "Moteur de rendu de spécification JSON avec composants fournis par l'utilisateur",
  "g.m0.a": "Spécification de liaison multi-agents inter-domaines de confiance",
  "g.m0.u": "Bus de transport SSE Agent-vers-UI",
  "g.m0.w": "Couches orthogonales",
  "g.m1.d": "Format de liaison et décodage",
  "g.m1.t": "Flat Map + RFC 6902 JSONL + Zod JSON Schema + prompt TS compact",
  "g.m1.o": "DSL positionnel personnalisé (`OpenUI Lang`)",
  "g.m1.a": "Enveloppe A2UI v1.0 JSONL + schéma Draft 2020-12",
  "g.m1.u": "Événements SSE typés (supportent toute charge utile)",
  "g.m1.w": "**Tone / Vercel / A2UI** (décodage contraint JSON Schema)",
  "g.m2.d": "Tokens de sortie bruts",
  "g.m2.t": "Prompt TS compact (-68 % en entrée) ; sortie JSONL standard minifiée",
  "g.m2.o": "Omet les clés répétées — ~20–35 % de tokens de sortie en moins",
  "g.m2.v": "Correctifs JSONL standard minifiés",
  "g.m2.a": "Enveloppe JSONL structurée (clés explicites)",
  "g.m2.u": "Frais de trame des événements SSE uniquement",
  "g.m2.w": "**OpenUI** (-20–35 % en sortie)",
  "g.m3.d": "Adoption dans l'écosystème",
  "g.m3.t": "Registre statique modulaire shadcn `{TONE_UI_DISPLAY_VERSION}` plus récent",
  "g.m3.o": "OSS en forte croissance + outillage Thesys",
  "g.m3.v": "Plus grande empreinte npm du rendu JSON",
  "g.m3.a": "Groupe de travail Google A2A / ADK",
  "g.m3.u": "Adoption la plus large côté frameworks d'agents",
  "g.m3.w": "**Vercel** (rendu) · **AG-UI** (transport)",
  "g.m4.d": "Système d'UI intégré",
  "g.m4.t": "`59` React 19 + `38` SFC UI Vue + tokens AA neutre pur",
  "g.m4.o": "Kit prédéfini `openui-ui` ou composants personnels",
  "g.m4.v": "Aucun intégré (design system à fournir)",
  "g.m4.a": "Widgets de référence uniquement",
  "g.m4.u": "Aucun (transport uniquement)",
  "g.m5.d": "Streaming et sécurité",
  "g.m5.t":
    "`lastValidChildren`, `dirtyPaths`, flux de réparation, garde URL/ReDoS, HITL `destructive` fail-closed",
  "g.m5.o": "Parseur incrémental + état de formulaire `pristine`",
  "g.m5.v": "JSONL incrémental + validation Zod",
  "g.m5.a": "Allowlist inter-domaines de confiance + surfaces isolées",
  "g.m5.u": "SSE résilient + `STATE_DELTA` RFC 6902",
  "g.m5.w": "**Tone UI** (exécution) · **A2UI** (spec)",
  "g.m6.d": "Interopérabilité et DevTools",
  "g.m6.t":
    "OpenUI 4 couches + AG-UI + A2UI + WebMCP + DevTools 100 % hors ligne et sans télémétrie",
  "g.m6.o": "OpenUI Lang + playground hébergé / AG-UI",
  "g.m6.v": "Intégration AI SDK ; aucun inspecteur embarqué",
  "g.m6.a": "Interopérabilité A2A / ADK / AG-UI ; zéro télémétrie",
  "g.m6.u": "Bus de transport universel + CopilotKit Cloud en option",
  "g.m6.w": "**Tone UI** (hub hors ligne) · **AG-UI** (bus)",
  "g.m7.d": "IM / E-mail et natif",
  "g.m7.t":
    "`8` compilateurs IM/E-mail (Feishu, Slack, Email…) + `59`-comp SwiftUI / Compose / WXSS",
  "g.m7.o": "Web React et Vue",
  "g.m7.v": "Web React et moteurs de rendu personnalisés",
  "g.m7.a": "Référence Web, Angular et Flutter",
  "g.m7.u": "SDK de transport multilingues (sans UI)",
  "g.c0.t": "Espaces de travail IA en production nécessitant une vraie UI de 59 composants",
  "g.c0.d":
    "Zéro dérive visuelle entre graphiques, KPI, formulaires, diffs et validations, avec contraste WCAG AA clair/sombre et sécurité de saisie `dirtyPaths`.",
  "g.c1.t": "GenUI en réseau isolé, confidentialité stricte ou audit d'entreprise",
  "g.c1.d":
    "`ToneGenUIDevtools` 100 % hors ligne (zéro CDN, zéro `postinstall`, zéro télémétrie), durcissement prototype/URL/ReDoS et HITL `destructive` fail-closed.",
  "g.c2.t": "Une seule spec déclarative pour le Web, 8 canaux IM/E-mail et le natif",
  "g.c2.d":
    "Compiler `ToneSpec` vers Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email, ainsi que SwiftUI, Jetpack Compose et Mini Program.",
  "g.c3.t": "Interopérabilité multiprotocole avec propriété du code source et zéro verrouillage",
  "g.c3.d":
    "Installer uniquement les tranches statiques nécessaires du registre (`core`, `openui`, `protocols`, `channels`, `devtools`) pour relier OpenUI, AG-UI et A2UI.",
  "g.a0.t": "Le volume de tokens de sortie bruts est votre contrainte n° 1",
  "g.a0.d":
    "Le DSL positionnel d'**OpenUI** réduit les tokens de sortie d'environ 20–35 % par rapport au JSONL. Utilisez OpenUI directement (ou injectez les 59 composants Tone via `createToneOpenUILibrary`).",
  "g.a1.t": "Design system mature non-Tone nécessitant une simple coquille JSON",
  "g.a1.d":
    "Choisissez directement **Vercel json-render** pour apporter votre propre kit de composants sans adopter le contrat visuel neutre pur de Tone UI.",
  "g.a2.t": "Besoin uniquement d'un bus de transport d'événements Agent-vers-UI",
  "g.a2.d":
    "Adoptez **AG-UI** directement pour les flux LangGraph, Mastra, CrewAI ou ADK ; ajoutez Tone UI seulement si vous voulez aussi un rendu contraint.",
  "g.a3.t": "Spécification de liaison neutre inter-organisations pour agents non fiables",
  "g.a3.d":
    "Normalisez les frontières externes sur **Google A2UI v1.0** (avec éventuellement `createToneA2UIAdapter` côté hôte pour le rendu visuel Tone).",
};

export default dict;
