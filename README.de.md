<div align="center">

<a href="https://tonenote.chendahuang.com/de">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="56" height="56" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**Keine violetten Verläufe. Keine leeren Untertitel.**

_Ein ruhiges Designsystem für Menschen und Coding-Agents._

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <strong>Deutsch</strong> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt.md">Português</a> ·
  <a href="./README.ar.md">العربية</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Latest Release" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/de">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-before-after-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-before-after-light.webp" />
    <img src="./docs/assets/hero-before-after-light.webp" alt="Vorher: typische KI-Abrechnungskarte mit violettem Verlauf und 7 Audit-Fehlern (MUST). Nachher: ruhige Tone-UI-Abrechnungsansicht mit 0 Fehlern und AAA 19,9:1 Kontrast." width="100%" />
  </picture>
</a>

</div>

```bash
npx skills add realchendahuang/tonenote
```

<p align="center">
  <a href="https://tonenote.chendahuang.com/de">Website →</a> ·
  <a href="https://tonenote.chendahuang.com/de/components">194 Komponenten</a> ·
  <a href="https://tonenote.chendahuang.com/de/system/principles">11 Prinzipien</a> ·
  <a href="https://tonenote.chendahuang.com/de/ai">Für KI</a>
</p>

---

Die meiste Software, die wir jeden Tag öffnen, ist zu laut.

Blinkende Punkte, Rahmen in Rahmen, Verläufe, die um Aufmerksamkeit buhlen, und Untertitel, die noch einmal wiederholen, was direkt darüber in der Überschrift steht. Wenn eine KI eine Oberfläche entwirft, lernt sie diesen lauten Durchschnitt – und wiederholt ihn überall.

**Gute Werkzeuge sollten nicht ermüden.**

Zurückhaltung ist weder kalt noch karg. Sie bedeutet, spätabends einen Bildschirm zu öffnen und zu spüren, wie die Augen endlich zur Ruhe kommen. Sie bedeutet, genau das zu finden, wofür man gekommen ist, ohne sich durch Abzeichen und Erklärtexte zu arbeiten. Weißraum lässt Platz zum Denken, während das Handwerk im Stillen trägt, statt um Beachtung zu bitten.

**Und guter Geschmack sollte nicht zerbrechlich sein.**

Wer in Ruhe allein arbeitet, kann eine einzelne Seite mühelos wirken lassen. Schwer wird es erst, diese Ruhe zu bewahren, wenn Fristen drücken, Teams wachsen und Coding-Agents an einem Nachmittag zehn Ansichten neu schreiben.

Genau dafür gibt es **Tone UI (v1.3)**. Was nach dem Weglassen alles Unnötigen übrig blieb, haben wir in 11 klare Prinzipien, eine ruhige neutrale Fläche und echte Browser-Prüfungen gefasst – damit Tempo niemals auf Kosten von Sorgfalt geht.

---

## 11 Designprinzipien

> _Einfach, nicht simpel; zurückhaltend, nicht laut._

| #    | Prinzip                        | Was uns wichtig ist                                                                                                                                                                          |
| :--- | :----------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `01` | **Ockhams Rasiermesser**       | Lässt sich etwas weglassen, ohne dass Klarheit oder Bedienung leiden, lass es weg.                                                                                                           |
| `02` | **Trennung der Belange**       | Lass Menschen bei der einen Sache bleiben, die vor ihnen liegt. Banner und Lärm bleiben draußen.                                                                                             |
| `03` | **Das Wesentliche zuerst**     | Lege das Wichtigste sanft in Reichweite; erkennbare Standardwerte wirken im Stillen, Erweiterungen öffnen sich erst auf Wunsch.                                                              |
| `04` | **Raum statt Rahmen**          | Tiefe entsteht durch Weißraum, Ausrichtung und Luft zum Atmen – nicht durch Rahmen in Rahmen. Glas bleibt Ebenen vorbehalten, die wirklich schweben.                                         |
| `05` | **Ein einziger Fokus**         | Lass pro Ansicht Raum für genau eine Hauptrolle. Neunzig Prozent ruhiger Grund, neun Prozent klare Schrift, höchstens ein Prozent Farbe für das, was wirklich zählt.                         |
| `06` | **Intuition zuerst**           | Wenn Form oder ein vertrautes Symbol für sich sprechen, bleib still. Gutes Design braucht keine Bedienungsanleitung.                                                                         |
| `07` | **Klare Sprache**              | Zeige Optionen, statt das Gedächtnis zu prüfen. Keine leeren Untertitel und keine `Acme`-Platzhalter; jede Schaltfläche sagt ehrlich, was sie tut.                                           |
| `08` | **Gewohnheit & Konsistenz**    | Achte Handgriffe, denen Menschen längst vertrauen (`⌘K`, `Esc`). Wer eine Ansicht versteht, findet sich in der nächsten sofort zurecht.                                                      |
| `09` | **Sofortiges Feedback**        | Jede Aktion verdient eine schnelle, ruhige, unterbrechbare Antwort (`≤ 250 ms`). Orientierungspunkte bleiben fest, Zahlen springen nicht, ladende Schaltflächen halten ihre Form.            |
| `10` | **Fehlerfreundlichkeit**       | Jeder verklickt sich einmal. Was rückgängig gemacht werden kann, lässt sich zurücknehmen; was endgültig ist, zeigt zuvor die Folgen; jede Fehler- und Leeransicht weist einen Weg nach vorn. |
| `11` | **Standardmäßig barrierefrei** | Klar am Mittag wie um Mitternacht, freundlich zu Tastaturen, Daumen und CJK-Eingabemethoden – niemand sollte gegen die Oberfläche ankämpfen müssen.                                          |

[Durch die interaktiven „Empfohlen / Vermeiden“-Karten blättern →](https://tonenote.chendahuang.com/de/system/principles)

---

## Wie es sich anfühlt

_Jeder Screenshot passt sich automatisch deinem hellen oder dunklen GitHub-Design an._

<a href="https://tonenote.chendahuang.com/de/showcase">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-showcase-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-showcase-light.webp" />
    <img src="./docs/assets/preview-showcase-light.webp" alt="Echte Anwendungen, gebaut mit Tone UI" width="100%" />
  </picture>
</a>

<p align="center"><sub>Echte Websites und Apps, gebaut mit Tone UI · <a href="https://tonenote.chendahuang.com/de/showcase">Showcase ansehen →</a><br />Etwas mit Tone UI gebaut? <a href="https://github.com/realchendahuang/tonenote/issues/new?template=submit-showcase.yml">Showcase einreichen →</a> · <a href="https://tonenote.chendahuang.com/de/showcase#submit">Einreichungswege</a></sub></p>

<table>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-components-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-components-light.webp" />
        <img src="./docs/assets/preview-components-light.webp" alt="194 interaktive Komponenten-Demos" width="100%" />
      </picture>
      <br /><sub>194 interaktive Komponenten-Demos</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-principles-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-principles-light.webp" />
        <img src="./docs/assets/preview-principles-light.webp" alt="Karten: Empfohlen / Vermeiden und 27 Spezifikationen" width="100%" />
      </picture>
      <br /><sub>Empfohlen / Vermeiden · 27 Spezifikationen in 5 Gruppen</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-system-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-system-light.webp" />
        <img src="./docs/assets/preview-system-light.webp" alt="Standardmäßig monochrom mit AAA-Kontrast und Live-OKLCH-Paletten" width="100%" />
      </picture>
      <br /><sub>AAA 19,9:1 Hell / 18,9:1 Dunkel · Live-OKLCH-Paletten</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-ai-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-ai-light.webp" />
        <img src="./docs/assets/preview-ai-light.webp" alt="Schrittweise Offenlegung für Coding-Agents" width="100%" />
      </picture>
      <br /><sub>Lädt nur, was die Aufgabe braucht · Offline-Prüfungen</sub>
    </td>
  </tr>
</table>

---

## Es prüft seine eigene Arbeit

Zweiundfünfzig automatisierte Prüfungen wachen über Kontrast, verschachtelte Rahmen, unruhige Bewegungen, Tippflächen und abgedroschene Texte, bevor etwas veröffentlicht wird. Hier ist ein echter Offline-Lauf gegen die **Vorher**-Karte oben – und noch einmal nach dem Aufräumen:

```text
$ node ~/.agents/skills/tone-ui/scripts/tone.mjs audit BillingBad.tsx
[tone-ui audit] FAIL · 1 file(s) · Clean: 0 · Remaining: 1 · MUST: 7 · SHOULD: 0
  [MUST] TONE-001:3  transition-all
  [MUST] TONE-003:5  font-bold (weights locked to 400 / 500 / 600)
  [MUST] TONE-004:7  outline-none without :focus-visible recovery
  [MUST] TONE-009:5  text-[11px], text-[10px] (12px floor)
  [MUST] TONE-011:3  from-purple-600, to-indigo-600, bg-white
  [MUST] TONE-013:6  "Manage your settings here", "john@acme.com"
  [MUST] TONE-015:8  bg-[#6d28d9]

$ node ~/.agents/skills/tone-ui/scripts/tone.mjs audit BillingClean.tsx
[tone-ui audit] PASS · 1 file(s) · Clean: 1 · Remaining: 0 · MUST: 0 · SHOULD: 0
```

- **Angenehm am Mittag wie um Mitternacht.** Klares Reinweiß (`#ffffff`) und blendfreies Obsidianschwarz (`#0a0a0b`) als Standard, auf Wunsch ergänzt durch warmen Sand, kühlen Schiefer oder Papier sowie 5 fein abgestimmte Akzentpaletten.
- **Von Anfang an für Englisch und Chinesisch gebaut.** Selbst gehostete Schriften Instrument Sans, Inter, IBM Plex Mono und wählbare chinesische Schriften (MiSans, HarmonyOS Sans, OPPO Sans), so abgestimmt, dass Abstände, Gewichte und Rhythmus einfach stimmen.
- **Eine Haltung für jeden Bildschirm.** Vollständige Bibliotheken für React 19 und Vue 3, Build-freies CSS für HTML- und Dokumentationsseiten, klar begrenzte generative Oberflächen sowie passende Token-Exporte für iOS, Android, Flutter, React Native, HarmonyOS und WeChat Mini Programs.

---

## Mit deinem Stack nutzen

Mit dem oben installierten Skill (Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, OpenCode, DeepSeek Harness) reicht eine einfache Anfrage:

```text
Erstelle mit Tone UI eine Seite für Abrechnung und Team-Einstellungen im hellen und dunklen Modus.
Halte dich an die 11 Designprinzipien und prüfe die Seite vor dem Abschluss.
```

Oder installiere React-19-Komponenten direkt über die `shadcn`-v3-Registry:

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## Ein ehrliches Wort

Tone UI will nicht jedes Projekt für sich gewinnen. Wer eine laute visuelle Persönlichkeit, das größte Plugin-Ökosystem oder zehn völlig unterschiedliche Gestaltungsrichtungen von Grund auf sucht, ist mit einem anderen Werkzeug besser beraten. Wir haben zwei offene Vergleiche geschrieben, die zeigen, wo andere Lösungen stärker sind – und wann man Tone UI **nicht** wählen sollte:

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([Online ↗](https://tonenote.chendahuang.com/de/comparisons))
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)**

---

<details>
<summary><strong>Unter der Haube: CLI, Vue 3, Vanilla, Native, GenUI, Datenschutz & lokale Entwicklung</strong></summary>

### Offline-Skill-CLI (`tone.mjs`)

Läuft lokal ganz ohne npm-Abhängigkeiten (`Node.js 18+`; Browser-Prüfungen nutzen `Node.js 22+` und lokales Chrome/Chromium/Edge). Dein Quellcode wird niemals hochgeladen.

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>]
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt
node ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --review-pack --sheet --motion
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare .tone/verify
node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate
node ~/.agents/skills/tone-ui/scripts/tone.mjs check-update
```

`check-update` prüft ausschließlich `/.well-known/skills/index.json` (10 Min. Drosselung, 2 s Timeout, still innerhalb von `.git`) und überschreibt keine Dateien, sofern du nicht ausdrücklich `--update` angibst (SHA-256-geprüft). Mit `TONE_NO_UPDATE_CHECK=1` lässt sich die Prüfung abschalten.

### Alternative Installationswege

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

### Stacks und Lieferstufen

| Stack                               | Umfang                                                                                                                                                                                                            |
| :---------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**      | **234** Registry-Einträge (**116** atomare UI-Komponenten, **14** modulare Slices, **10** Blocks), `@tone-ui/sdk`, **59 Komponenten** in `@tone-ui/json-render` (auf Basis von `@base-ui/react` + `motion/react`) |
| **Vue 3 / Nuxt**                    | **38** offizielle SFCs (**43** Einträge in `/r/tone-vue/registry.json`), Tailwind-v4-Brücke, OKLCH-Composables, GenUI, Takumi OG                                                                                  |
| **Vanilla / HTMX / Docs / SolidJS** | `tone.min.css`, `tone-vanilla.js`, `tone-sdk.js`, `tone-inspector.js`, Brücken für VitePress / Starlight / Fumadocs                                                                                               |
| **Native & Mini Programs**          | SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, WeChat WXSS (`/r/tone/native/*`)                                                                                                                |

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# Native Tokens
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

Registriere `@tone` in `components.json` für kurze Installationsbefehle:

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

Wichtige Endpunkte (`https://tonenote.chendahuang.com`): `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json` (W3C DTCG) · `/packs/tone/figma-variables.json` · [Beispiel OpenUI × AG-UI](./examples/openui-tone-ui/README.md).

### Lokale Entwicklung

Erfordert `Node.js >= 22` und `pnpm >= 10`.

```bash
pnpm install
pnpm run dev                            # Registry bauen und lokale Workbench starten
pnpm run build:registry                 # Tokens, CSS, Registry, tone.mjs und KI-Dokumentation kompilieren
pnpm run validate:registry -- --strict  # Prüfung auf Null-Abweichung
pnpm run check                          # Typecheck + oxlint + oxfmt + Vitest
pnpm run build                          # Produktions-Build + SSG-Prerendering für 10 Sprachen
pnpm run test:e2e                       # Playwright-E2E-Testsuite
pnpm run verify:gate                    # Browser-Gate: visuell (16) + Bewegung (12)
pnpm run deploy                         # Vollständiger Build, Prüfungen und Cloudflare-Deploy
```

### Dokumentation

- [Designverfassung (`DESIGN.md`)](./registry/systems/brands/tone/DESIGN.md) · [Quelle der Prinzipien (`principles.ts`)](./packages/core/src/principles.ts) · [Änderungsprotokoll](./CHANGELOG.md) · [Mitwirken](./CONTRIBUTING.md)

</details>

---

## Danksagung

Mit Dank an die Projekte und Menschen, die diese Arbeit tragen: [Oil UI](https://github.com/oil-oil/oil-ui), [Base UI](https://base-ui.com), [shadcn/ui](https://ui.shadcn.com), [shadcn-vue](https://www.shadcn-vue.com), [components.build](https://www.components.build), [Radix Colors](https://www.radix-ui.com/colors), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Emil Kowalski](https://emilkowal.ski), [Rauno Freiberg](https://rauno.me), [Vercel `json-render`](https://github.com/vercel-labs/json-render), [`skills.sh`](https://skills.sh), [Impeccable](https://github.com/pbakaus/impeccable), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [Lucide](https://lucide.dev) sowie **Instrument Sans**, **Inter**, **IBM Plex Mono**, **MiSans VF**, **HarmonyOS Sans** und **OPPO Sans 4.0**. ([Vollständige Danksagung ↗](https://tonenote.chendahuang.com/de/about#acknowledgments))

---

<div align="center">

_Möge jede Software, die wir veröffentlichen, ein wenig leiser sein – und ein wenig respektvoller gegenüber dem Menschen auf der anderen Seite des Bildschirms._

[MIT](./LICENSE)

</div>
