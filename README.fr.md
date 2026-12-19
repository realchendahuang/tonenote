<div align="center">

<a href="https://tonenote.chendahuang.com/fr">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="60" height="60" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**Ni dégradés violets. Ni sous-titres superflus.**

_Un système de design apaisé, pour les humains et les agents de code._

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <strong>Français</strong> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt.md">Português</a> ·
  <a href="./README.ar.md">العربية</a>
</p>

<p>
  <a href="https://tonenote.chendahuang.com/fr">Site en ligne →</a> ·
  <a href="https://tonenote.chendahuang.com/fr/components">Composants</a> ·
  <a href="https://tonenote.chendahuang.com/fr/system/principles">11 principes</a> ·
  <a href="https://tonenote.chendahuang.com/fr/ai">Pour l’IA</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Dernière version" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="Licence MIT" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/fr">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-overview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-overview-light.png" />
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI — Ni dégradés violets. Ni sous-titres superflus." width="100%" />
  </picture>
</a>

</div>

---

La plupart des logiciels que nous ouvrons chaque jour font trop de bruit.

Pastilles clignotantes, cadres imbriqués dans des cadres, dégradés qui quémandent un regard, sous-titres qui répètent mot pour mot le titre juste au-dessus. Lorsqu’une IA conçoit une interface, elle retient cette moyenne tapageuse — et la recopie partout.

**Un bon outil ne devrait pas vous fatiguer.**

La retenue n’est ni froide ni démunie. C’est ouvrir un écran tard le soir et sentir enfin son regard se détendre. C’est trouver d’emblée la seule chose que l’on était venu faire, sans devoir écarter badges et explications. C’est un espace vide qui laisse place à la pensée, tandis que le soin porté aux détails vous soutient en silence, sans jamais chercher à se faire remarquer.

**Le bon goût ne devrait pas non plus être fragile.**

Travailler seul, à son rythme, permet de rendre une page d’une évidence rare. Le plus difficile est de préserver ce calme lorsque les échéances se resserrent, que les équipes s’agrandissent et que les agents de code réécrivent dix écrans en un après-midi.

C’est pour cela que nous avons conçu **Tone UI (v1.3)**. Nous avons réuni ce qui subsiste une fois tout le superflu écarté en 11 principes limpides, une toile neutre et épurée, et des vérifications en navigateur réel qui tiennent la ligne — pour qu’aller vite ne signifie jamais renoncer au soin.

---

## 11 principes de design

> _Simple, jamais simpliste ; mesuré, jamais tapageur._

| #    | Principe                           | Ce que nous gardons à l’esprit                                                                                                                                                                                 |
| :--- | :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `01` | **Rasoir d’Ockham**                | Si l’enlever laisse la clarté intacte et le geste fluide, laissons-le partir.                                                                                                                                  |
| `02` | **Séparation des préoccupations**  | Laissons chacun face à la seule tâche qu’il a devant lui. Bandeaux et distractions restent à la porte.                                                                                                         |
| `03` | **L’essentiel d’abord**            | Mettons doucement à portée ce qui compte le plus ; réglons en silence ce qui peut être déduit, et ne dévoilons les options avancées que sur demande.                                                           |
| `04` | **L’espace plutôt que l’ornement** | Faisons naître la profondeur par le vide, l’alignement et la respiration — non par des boîtes dans des boîtes. Réservons le verre aux couches qui flottent vraiment.                                           |
| `05` | **Un seul foyer**                  | Laissons place à un unique protagoniste par écran. 90 % de fond calme, 9 % d’encre nette, au plus 1 % de couleur pour ce qui importe vraiment.                                                                 |
| `06` | **L’intuition avant tout**         | Quand une forme ou une icône familière parle d’elle-même, sachons nous taire. Un bon design ne devrait pas s’accompagner d’un mode d’emploi.                                                                   |
| `07` | **Un texte limpide**               | Plaçons les choix sous les yeux plutôt que d’éprouver la mémoire. Écartons les sous-titres de remplissage et les faux textes `Acme` ; chaque bouton dit honnêtement ce qu’il fait.                             |
| `08` | **Habitudes et cohérence**         | Respectons les gestes que l’on maîtrise déjà (`⌘K`, `Esc`). Comprendre un écran, c’est déjà se sentir chez soi dans le suivant.                                                                                |
| `09` | **Réponse immédiate**              | Chaque action mérite un retour vif, calme et interruptible (`≤ 250 ms`). Les repères restent stables ; les chiffres ne vacillent pas ; les boutons en chargement gardent leur forme.                           |
| `10` | **Droit à l’erreur**               | Tout le monde clique à côté. Ce qui peut se réparer s’accompagne d’un « Annuler » ; ce qui ne le peut pas annonce d’abord ses conséquences ; chaque erreur et chaque état vide ouvrent un chemin vers l’avant. |
| `11` | **Accessible par défaut**          | Lisible en plein midi comme à minuit, attentif au clavier, au pouce comme aux méthodes de saisie CJK — personne ne devrait avoir à lutter contre l’interface.                                                  |

[Parcourir les cartes interactives « À faire / À éviter » →](https://tonenote.chendahuang.com/fr/system/principles)

---

## Ce que l’on ressent

|                                  Clair                                  |                                 Sombre                                  |
| :---------------------------------------------------------------------: | :---------------------------------------------------------------------: |
| ![Composants en mode clair](./docs/assets/preview-components-light.png) | ![Composants en mode sombre](./docs/assets/preview-components-dark.png) |
|             _194 démonstrations de composants interactives_             |           _Une profondeur sombre apaisée, sans éblouissement_           |
| ![Principes en mode clair](./docs/assets/preview-principles-light.png)  | ![Principes en mode sombre](./docs/assets/preview-principles-dark.png)  |
|              _Cartes interactives « À faire / À éviter »_               |          _27 spécifications de design réparties en 5 groupes_           |
|     ![Tokens en mode clair](./docs/assets/preview-system-light.png)     |     ![Tokens en mode sombre](./docs/assets/preview-system-dark.png)     |
|             _Monochrome par défaut · contraste AAA 19,9:1_              |         _Mode sombre · AAA 18,9:1 et palettes OKLCH en direct_          |
|     ![Pour l’IA en mode clair](./docs/assets/preview-ai-light.png)      |     ![Pour l’IA en mode sombre](./docs/assets/preview-ai-dark.png)      |
|            _Ne charge que ce que la tâche demande vraiment_             |          _Vérifications hors ligne et invites prêtes à copier_          |

---

## Ces détails discrets qui restent

- **Agréable à midi comme à minuit.** Blanc pur net (`#ffffff`) et obsidienne sans éblouissement (`#0a0a0b`) par défaut, accompagnés au choix de surfaces sable chaud, ardoise froide ou papier, ainsi que de 5 palettes d’accentuation finement calibrées.
- **Pensé pour l’anglais et le chinois dès le premier jour.** Polices auto-hébergées Instrument Sans, Inter, IBM Plex Mono et typographies chinoises au choix (MiSans, HarmonyOS Sans, OPPO Sans), réglées pour que l’interlignage, la graisse et le rythme trouvent naturellement leur équilibre.
- **Il veille aux dérives avant la mise en ligne.** 52 vérifications automatisées surveillent les contrastes, les boîtes imbriquées, les animations brusques, les zones tactiles sur mobile et les formulations convenues — afin que la précipitation ou les agents de code ne défassent jamais le calme en silence.
- **Un même esprit sur chaque écran.** Bibliothèques complètes React 19 et Vue 3, CSS sans compilation pour HTML et sites de documentation, interface générative encadrée, et exports de tokens assortis pour iOS, Android, Flutter, React Native, HarmonyOS et les mini-programmes WeChat.

---

## Commencer en 30 secondes

### Avec votre agent de code

Compatible avec Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, OpenCode et DeepSeek Harness.

```bash
npx skills add realchendahuang/tonenote
```

Puis formulez simplement ce que vous souhaitez bâtir :

```text
Conçois une page de facturation et de paramètres d’équipe avec Tone UI, en mode clair et en mode sombre.
Respecte les 11 principes de design et vérifie la page avant de terminer.
```

### Avec React et Tailwind CSS

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## Un mot franc

Tone UI ne cherche pas à convenir à tous les projets. Si vous recherchez une personnalité visuelle très affirmée, le plus vaste écosystème d’extensions ou dix directions artistiques divergentes créées de zéro, un autre outil vous servira mieux. Nous avons rédigé deux comparatifs sans détour, qui disent où d’autres approches excellent — et quand il vaut mieux **ne pas** choisir Tone UI :

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([En ligne ↗](https://tonenote.chendahuang.com/fr/comparisons))
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)**

---

<details>
<summary><strong>Sous le capot : CLI, Vue 3, Vanilla, natif, GenUI, confidentialité et développement local</strong></summary>

### CLI hors ligne (`tone.mjs`)

S’exécute localement sans aucune dépendance npm (`Node.js 18+` ; les vérifications navigateur requièrent `Node.js 22+` et une installation locale de Chrome, Chromium ou Edge). Ne téléverse jamais votre code source.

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

`check-update` interroge uniquement `/.well-known/skills/index.json` (limite de fréquence de 10 min, délai maximal de 2 s, silencieux dans un dépôt `.git`) et ne remplace aucun fichier sans l’option explicite `--update` (vérification SHA-256). Désactivable avec `TONE_NO_UPDATE_CHECK=1`.

### Autres modes d’installation

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

### Technologies et formats de livraison

| Environnement                       | Contenu                                                                                                                                                                                                    |
| :---------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**      | **234** éléments de registre (**116** composants atomiques, **14** modules découpés, **10** blocs), `@tone-ui/sdk`, `@tone-ui/json-render` (**59 composants**, bâti sur `@base-ui/react` + `motion/react`) |
| **Vue 3 / Nuxt**                    | **38** SFC officiels (**43** éléments dans `/r/tone-vue/registry.json`), passerelle Tailwind v4, composables OKLCH, GenUI, Takumi OG                                                                       |
| **Vanilla / HTMX / Docs / SolidJS** | `tone.min.css`, `tone-vanilla.js`, `tone-sdk.js`, `tone-inspector.js`, passerelles VitePress / Starlight / Fumadocs                                                                                        |
| **Natif et mini-programmes**        | SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, WeChat WXSS (`/r/tone/native/*`)                                                                                                         |

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# Tokens natifs
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

Ajoutez `@tone` à `components.json` pour raccourcir les commandes d’installation :

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

Points d’entrée principaux (`https://tonenote.chendahuang.com`) : `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json` (W3C DTCG) · `/packs/tone/figma-variables.json` · [Exemple OpenUI × AG-UI](./examples/openui-tone-ui/README.md).

### Développement local

Requiert `Node.js >= 22` et `pnpm >= 10`.

```bash
pnpm install
pnpm run dev                            # Construire le registre et lancer l’atelier local
pnpm run build:registry                 # Compiler tokens, CSS, registre, tone.mjs et documentation IA
pnpm run validate:registry -- --strict  # Vérification sans dérive
pnpm run check                          # Vérification des types + oxlint + oxfmt + Vitest
pnpm run build                          # Build de production + prérendu SSG en 10 langues
pnpm run test:e2e                       # Suite Playwright E2E
pnpm run verify:gate                    # Vérifications navigateur réel : visuel (16) + mouvement (12)
pnpm run deploy                         # Build complet, vérifications et déploiement Cloudflare
```

### Documentation

- [Charte de design (`DESIGN.md`)](./registry/systems/brands/tone/DESIGN.md) · [Source des principes (`principles.ts`)](./packages/core/src/principles.ts) · [Journal des modifications](./CHANGELOG.md) · [Contribuer](./CONTRIBUTING.md)

</details>

---

## Remerciements

Appuyé avec modestie sur les épaules d’[Oil UI](https://github.com/oil-oil/oil-ui), [Base UI](https://base-ui.com), [shadcn/ui](https://ui.shadcn.com), [shadcn-vue](https://www.shadcn-vue.com), [components.build](https://www.components.build), [Radix Colors](https://www.radix-ui.com/colors), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Emil Kowalski](https://emilkowal.ski), [Rauno Freiberg](https://rauno.me), [Vercel `json-render`](https://github.com/vercel-labs/json-render), [`skills.sh`](https://skills.sh), [Impeccable](https://github.com/pbakaus/impeccable), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [Lucide](https://lucide.dev), ainsi que **Instrument Sans**, **Inter**, **IBM Plex Mono**, **MiSans VF**, **HarmonyOS Sans** et **OPPO Sans 4.0**. ([Crédits complets ↗](https://tonenote.chendahuang.com/fr/about#acknowledgments))

---

## Star History

<a href="https://www.star-history.com/#realchendahuang/tonenote&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
  </picture>
</a>

---

<div align="center">

_Puisse chaque logiciel que nous livrons se faire un peu moins bruyant, et un peu plus respectueux de la personne de l’autre côté de l’écran._

[MIT](./LICENSE)

</div>
