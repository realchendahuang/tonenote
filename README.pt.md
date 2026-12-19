<div align="center">

<a href="https://tonenote.chendahuang.com/pt">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="56" height="56" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**Sem gradientes roxos. Sem subtítulos de enfeite.**

_Um sistema de design silencioso para pessoas e agentes de código._

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.es.md">Español</a> ·
  <strong>Português</strong> ·
  <a href="./README.ar.md">العربية</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Última versão" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="Licença MIT" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/pt">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-before-after-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-before-after-light.webp" />
    <img src="./docs/assets/hero-before-after-light.webp" alt="Antes: cartão de cobrança típico de IA com gradiente roxo e 7 erros de auditoria (MUST). Depois: tela de cobrança calma em Tone UI, com 0 erros e contraste AAA 19.9:1." width="100%" />
  </picture>
</a>

</div>

```bash
npx skills add realchendahuang/tonenote
```

<p align="center">
  <a href="https://tonenote.chendahuang.com/pt">Site online →</a> ·
  <a href="https://tonenote.chendahuang.com/pt/components">194 componentes</a> ·
  <a href="https://tonenote.chendahuang.com/pt/system/principles">11 princípios</a> ·
  <a href="https://tonenote.chendahuang.com/pt/ai">Para IA</a>
</p>

---

A maioria dos softwares que abrimos todos os dias faz barulho demais.

Pontos piscando, caixas dentro de caixas, gradientes implorando por atenção e subtítulos que apenas repetem o título logo acima. Quando uma IA constrói uma interface, ela aprende essa média ruidosa — e a espalha por toda parte.

**Boas ferramentas não deveriam cansar você.**

Contenção não é frieza, nem vazio. É abrir uma tela tarde da noite e sentir os olhos finalmente descansarem. É encontrar o que você veio fazer sem precisar atravessar selos e explicações. É o espaço em branco dando fôlego ao pensamento, enquanto o cuidado nos detalhes sustenta tudo em silêncio, sem pedir para ser notado.

**E bom gosto não deveria ser frágil.**

Uma pessoa trabalhando com calma consegue fazer uma página parecer leve. O difícil é manter essa serenidade quando o prazo aperta, a equipe cresce e agentes de código reescrevem dez telas em uma tarde.

Foi por isso que criamos o **Tone UI (v1.3)**. Transformamos o que resta depois de cortar o excesso em 11 princípios diretos, uma superfície neutra e limpa e verificações em navegador real que seguram o padrão — para que ir rápido nunca signifique perder o cuidado.

---

## 11 princípios de design

> _Simples, sem ser simplório; contido, sem fazer barulho._

| #    | Princípio                          | O que mantemos em mente                                                                                                                                                         |
| :--- | :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `01` | **Navalha de Occam**               | Se tirar algo mantém tudo claro e a tarefa continua leve, deixe ir.                                                                                                             |
| `02` | **Separação de responsabilidades** | Deixe as pessoas concentradas no que está diante delas. Avisos e ruídos ficam do lado de fora.                                                                                  |
| `03` | **Essencial primeiro**             | Coloque o que mais importa com delicadeza ao alcance; cuide em silêncio dos padrões inferidos e revele opções avançadas apenas quando pedidas.                                  |
| `04` | **Espaço em vez de moldura**       | Crie profundidade com respiro, alinhamento e espaço em branco — não com caixas dentro de caixas. Guarde o efeito de vidro para o que realmente flutua.                          |
| `05` | **Foco único**                     | Deixe lugar para um só protagonista por tela. Noventa por cento de fundo sereno, nove por cento de tinta nítida e, no máximo, um por cento de cor para o que realmente importa. |
| `06` | **Intuição primeiro**              | Quando a forma ou um ícone conhecido já falam por si, fique em silêncio. Bom design não precisa vir com manual.                                                                 |
| `07` | **Texto claro**                    | Coloque as opções diante das pessoas em vez de testar sua memória. Sem subtítulos de enfeite nem texto falso de `Acme`; todo botão deve dizer com honestidade o que faz.        |
| `08` | **Convenções e consistência**      | Respeite hábitos em que as pessoas já confiam (`⌘K`, `Esc`). Aprendeu uma tela, a próxima já parece casa.                                                                       |
| `09` | **Resposta imediata**              | Toda ação merece uma resposta rápida, calma e interrompível (`≤ 250ms`). Âncoras ficam firmes, números não tremem e botões em carregamento mantêm sua forma.                    |
| `10` | **Tolerância ao erro**             | Todo mundo clica errado. Desfaça o que pode ser desfeito; mostre as consequências antes do que não pode; faça todo erro e estado vazio apontarem um caminho para seguir.        |
| `11` | **Acessível por padrão**           | Claro ao meio-dia e à meia-noite, gentil com teclados, polegares e métodos de entrada CJK — ninguém deveria precisar brigar com a interface.                                    |

[Folheie os cartões interativos de Fazer / Evitar →](https://tonenote.chendahuang.com/pt/system/principles)

---

## Como é na prática

_Cada captura se adapta automaticamente ao tema claro ou escuro do seu GitHub._

<a href="https://tonenote.chendahuang.com/pt/showcase">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-showcase-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-showcase-light.webp" />
    <img src="./docs/assets/preview-showcase-light.webp" alt="Apps reais construídos com Tone UI" width="100%" />
  </picture>
</a>

<p align="center"><sub>Sites e apps reais construídos com Tone UI · <a href="https://tonenote.chendahuang.com/pt/showcase">Explorar vitrine →</a><br />Criou algo com Tone UI? <a href="https://github.com/realchendahuang/tonenote/issues/new?template=submit-showcase.yml">Envie seu showcase →</a> · <a href="https://tonenote.chendahuang.com/pt/showcase#submit">Como enviar</a></sub></p>

<table>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-components-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-components-light.webp" />
        <img src="./docs/assets/preview-components-light.webp" alt="194 demonstrações interativas de componentes" width="100%" />
      </picture>
      <br /><sub>194 demonstrações interativas de componentes</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-principles-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-principles-light.webp" />
        <img src="./docs/assets/preview-principles-light.webp" alt="Cartões de Fazer / Evitar e 27 especificações" width="100%" />
      </picture>
      <br /><sub>Cartões de Fazer / Evitar · 27 especificações em 5 grupos</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-system-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-system-light.webp" />
        <img src="./docs/assets/preview-system-light.webp" alt="Padrão monocromático com contraste AAA e paletas OKLCH ao vivo" width="100%" />
      </picture>
      <br /><sub>AAA 19.9:1 claro / 18.9:1 escuro · paletas OKLCH ao vivo</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-ai-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-ai-light.webp" />
        <img src="./docs/assets/preview-ai-light.webp" alt="Divulgação progressiva para agentes de código" width="100%" />
      </picture>
      <br /><sub>Carrega apenas o que a tarefa pede · verificações offline</sub>
    </td>
  </tr>
</table>

---

## Ele verifica o próprio trabalho

Cinquenta e duas verificações automatizadas ficam atentas a contraste, caixas aninhadas, movimento brusco, áreas de toque e textos clichês antes de qualquer entrega. Aqui está uma execução offline real contra o cartão **Antes** acima — e outra logo depois da limpeza:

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

- **Confortável ao meio-dia e à meia-noite.** Branco puro e nítido (`#ffffff`) e obsidiana sem ofuscamento (`#0a0a0b`) por padrão, com opções de areia quente, ardósia fria e papel, além de 5 paletas de destaque calibradas.
- **Feito para inglês e chinês desde o primeiro dia.** Instrument Sans, Inter e IBM Plex Mono auto-hospedadas, além de fontes chinesas selecionáveis (MiSans, HarmonyOS Sans, OPPO Sans), ajustadas para que espaçamento, peso e ritmo simplesmente pareçam certos.
- **Um só espírito, em todas as telas.** Bibliotecas completas para React 19 e Vue 3, CSS sem etapa de build para HTML e sites de documentação, Generative UI restrita e exportações de tokens equivalentes para iOS, Android, Flutter, React Native, HarmonyOS e WeChat Mini Programs.

---

## Use na sua stack

Com a Skill instalada acima (Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, OpenCode e DeepSeek Harness), é só pedir:

```text
Crie uma página de cobrança e configurações de equipe com o Tone UI nos modos claro e escuro.
Siga os 11 princípios de design e verifique a página antes de concluir.
```

Ou instale os componentes React 19 diretamente pelo registry `shadcn` v3:

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## Uma palavra honesta

O Tone UI não tenta ganhar todos os projetos. Se você busca uma personalidade visual marcante, o maior ecossistema de plugins ou dez direções de arte bem distintas partindo do zero, outra ferramenta vai servir melhor. Escrevemos duas comparações francas mostrando onde outras ferramentas se destacam — e quando **não** escolher o Tone UI:

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([Ver online ↗](https://tonenote.chendahuang.com/pt/comparisons))
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)**

---

<details>
<summary><strong>Por dentro: CLI, Vue 3, Vanilla, Nativo, GenUI, privacidade e desenvolvimento local</strong></summary>

### CLI offline da Skill (`tone.mjs`)

Roda localmente sem nenhuma dependência npm (`Node.js 18+`; verificações no navegador usam `Node.js 22+` e Chrome/Chromium/Edge locais). Nunca envia seu código-fonte.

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

`check-update` consulta apenas `/.well-known/skills/index.json` (limite de 10m, timeout de 2s, silencioso dentro de `.git`) e nunca sobrescreve arquivos a menos que você passe `--update` (com verificação SHA-256). Desative com `TONE_NO_UPDATE_CHECK=1`.

### Outros instaladores

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

### Stacks e níveis de entrega

| Stack                               | Destaques                                                                                                                                                                                                            |
| :---------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**      | **234** itens no registry (**116** componentes atômicos de UI, **14** slices modulares, **10** blocos), `@tone-ui/sdk`, `@tone-ui/json-render` com **59 componentes** (baseado em `@base-ui/react` + `motion/react`) |
| **Vue 3 / Nuxt**                    | **38** SFCs oficiais (**43** itens em `/r/tone-vue/registry.json`), ponte para Tailwind v4, composables OKLCH, GenUI, Takumi OG                                                                                      |
| **Vanilla / HTMX / Docs / SolidJS** | `tone.min.css`, `tone-vanilla.js`, `tone-sdk.js`, `tone-inspector.js`, pontes para VitePress / Starlight / Fumadocs                                                                                                  |
| **Nativo e Mini Program**           | SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, WeChat WXSS (`/r/tone/native/*`)                                                                                                                   |

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# Tokens nativos
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

Adicione `@tone` ao `components.json` para instalações mais curtas:

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

Principais endpoints (`https://tonenote.chendahuang.com`): `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json` (W3C DTCG) · `/packs/tone/figma-variables.json` · [Exemplo OpenUI × AG-UI](./examples/openui-tone-ui/README.md).

### Desenvolvimento local

Requer `Node.js >= 22` e `pnpm >= 10`.

```bash
pnpm install
pnpm run dev                            # Compila o registry e inicia o ambiente local
pnpm run build:registry                 # Compila tokens, CSS, registry, tone.mjs e docs de IA
pnpm run validate:registry -- --strict  # Validação sem divergências
pnpm run check                          # Typecheck + oxlint + oxfmt + Vitest
pnpm run build                          # Build de produção + pré-renderização SSG em 10 idiomas
pnpm run test:e2e                       # Suíte Playwright E2E
pnpm run verify:gate                    # Gate em navegador real: visual (16) + movimento (12)
pnpm run deploy                         # Build completo, verificações e deploy na Cloudflare
```

### Documentação

- [Constituição de design (`DESIGN.md`)](./registry/systems/brands/tone/DESIGN.md) · [Fonte dos princípios (`principles.ts`)](./packages/core/src/principles.ts) · [Histórico de alterações](./CHANGELOG.md) · [Como contribuir](./CONTRIBUTING.md)

</details>

---

## Agradecimentos

Apoiados com leveza nos ombros de [Oil UI](https://github.com/oil-oil/oil-ui), [Base UI](https://base-ui.com), [shadcn/ui](https://ui.shadcn.com), [shadcn-vue](https://www.shadcn-vue.com), [components.build](https://www.components.build), [Radix Colors](https://www.radix-ui.com/colors), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Emil Kowalski](https://emilkowal.ski), [Rauno Freiberg](https://rauno.me), [Vercel `json-render`](https://github.com/vercel-labs/json-render), [`skills.sh`](https://skills.sh), [Impeccable](https://github.com/pbakaus/impeccable), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [Lucide](https://lucide.dev), **Instrument Sans**, **Inter**, **IBM Plex Mono**, **MiSans VF**, **HarmonyOS Sans** e **OPPO Sans 4.0**. ([Créditos completos ↗](https://tonenote.chendahuang.com/pt/about#acknowledgments))

---

<div align="center">

_Que cada software que entregamos pareça um pouco menos ruidoso e um pouco mais respeitoso com quem está do outro lado da tela._

[MIT](./LICENSE)

</div>
