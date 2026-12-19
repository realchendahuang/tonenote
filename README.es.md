<div align="center">

<a href="https://tonenote.chendahuang.com/es">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="56" height="56" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**Sin degradados morados. Sin subtítulos de relleno.**

_Un sistema de diseño sereno para personas y agentes de código._

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.fr.md">Français</a> ·
  <strong>Español</strong> ·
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

<a href="https://tonenote.chendahuang.com/es">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-before-after-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-before-after-light.webp" />
    <img src="./docs/assets/hero-before-after-light.webp" alt="Antes: típica tarjeta de facturación generada por IA con degradado morado y 7 errores MUST. Después: vista de facturación serena con Tone UI, 0 errores y contraste AAA 19.9:1." width="100%" />
  </picture>
</a>

</div>

```bash
npx skills add realchendahuang/tonenote
```

<p align="center">
  <a href="https://tonenote.chendahuang.com/es">Sitio en vivo →</a> ·
  <a href="https://tonenote.chendahuang.com/es/components">194 componentes</a> ·
  <a href="https://tonenote.chendahuang.com/es/system/principles">11 principios</a> ·
  <a href="https://tonenote.chendahuang.com/es/ai">Para IA</a>
</p>

---

La mayoría del software que abrimos cada día hace demasiado ruido.

Puntos que parpadean, cajas dentro de cajas, degradados que reclaman atención y subtítulos que repiten el título que ya está justo encima. Cuando una IA construye una interfaz, aprende ese promedio ruidoso y lo replica en todas partes.

**Las buenas herramientas no deberían cansarte.**

La contención no es fría ni vacía. Es abrir una pantalla entrada la noche y sentir que la vista al fin descansa. Es encontrar justo lo que viniste a hacer sin abrirte paso entre insignias y explicaciones. Es el espacio en blanco dándote aire para pensar, mientras el oficio te sostiene en silencio en lugar de pedir que lo miren.

**Y el buen gusto no debería ser frágil.**

Trabajando sin prisa, una sola persona puede hacer que una página se sienta natural. Lo difícil es sostener esa calma cuando aprietan los plazos, el equipo crece y los agentes de código reescriben diez pantallas en una sola tarde.

Por eso creamos **Tone UI (v1.3)**. Destilamos las decisiones que quedan al quitar todo lo innecesario en 11 principios claros, un lienzo neutro limpio y comprobaciones en navegador real que sostienen el criterio, para que ir rápido nunca signifique renunciar al cuidado.

---

## 11 principios de diseño

> _Simple, no simplista; contenido, no estridente._

| #    | Principio                           | Lo que tenemos presente                                                                                                                                                                        |
| :--- | :---------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `01` | **Navaja de Occam**                 | Si al quitarlo la claridad sigue intacta y la tarea fluye igual de bien, déjalo ir.                                                                                                            |
| `02` | **Separación de responsabilidades** | Deja que cada persona se quede con lo único que tiene delante. Los avisos y el ruido se quedan fuera.                                                                                          |
| `03` | **Lo esencial primero**             | Acerca con suavidad lo que más importa; resuelve en silencio los valores que se deducen solos y despliega las opciones avanzadas solo cuando se piden.                                         |
| `04` | **Espacio antes que marcos**        | Crea profundidad con espacio en blanco, alineación y aire, no con cajas dentro de cajas. Reserva el cristal para las capas que realmente flotan.                                               |
| `05` | **Foco único**                      | Deja lugar para un solo protagonista por pantalla. Noventa por ciento de fondo sereno, nueve por ciento de tinta clara y, a lo sumo, un uno por ciento de color para lo que de verdad importa. |
| `06` | **Intuición primero**               | Si la forma o un icono familiar hablan por sí solos, no hace falta añadir más. El buen diseño no debería venir con manual.                                                                     |
| `07` | **Texto claro**                     | Pon las opciones a la vista en lugar de poner a prueba la memoria. Sin subtítulos de relleno ni textos falsos de `Acme`; cada botón debe decir con honestidad lo que hace.                     |
| `08` | **Convenciones y coherencia**       | Respeta los hábitos en los que la gente ya confía (`⌘K`, `Esc`). Si entiendes una pantalla, la siguiente ya se siente como en casa.                                                            |
| `09` | **Respuesta inmediata**             | Cada acción merece una respuesta rápida, serena e interrumpible (`≤ 250ms`). Los anclajes permanecen firmes; las cifras nunca bailan; los botones en carga conservan su forma.                 |
| `10` | **Tolerancia al error**             | Todos hacemos clic donde no es. Deshaz lo que se pueda deshacer; muestra las consecuencias antes de lo irreversible; haz que cada error y cada estado vacío señalen cómo seguir adelante.      |
| `11` | **Accesible por defecto**           | Legible al mediodía y a medianoche, amable con el teclado, los pulgares y los métodos de entrada CJK por igual: nadie debería luchar contra la interfaz.                                       |

[Explora las tarjetas interactivas de Qué hacer / Qué evitar →](https://tonenote.chendahuang.com/es/system/principles)

---

## Cómo se siente

_Cada captura se adapta automáticamente al tema claro u oscuro de GitHub._

<a href="https://tonenote.chendahuang.com/es/showcase">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-showcase-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-showcase-light.webp" />
    <img src="./docs/assets/preview-showcase-light.webp" alt="Aplicaciones reales construidas con Tone UI" width="100%" />
  </picture>
</a>

<p align="center"><sub>Sitios y aplicaciones reales construidos con Tone UI · <a href="https://tonenote.chendahuang.com/es/showcase">Explorar galería →</a><br />¿Construiste algo con Tone UI? <a href="https://github.com/realchendahuang/tonenote/issues/new?template=submit-showcase.yml">Envía tu showcase →</a> · <a href="https://tonenote.chendahuang.com/es/showcase#submit">Cómo enviar</a></sub></p>

<table>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-components-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-components-light.webp" />
        <img src="./docs/assets/preview-components-light.webp" alt="194 demostraciones interactivas de componentes" width="100%" />
      </picture>
      <br /><sub>194 demostraciones interactivas en vivo</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-principles-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-principles-light.webp" />
        <img src="./docs/assets/preview-principles-light.webp" alt="Tarjetas de Qué hacer / Qué evitar y 27 especificaciones" width="100%" />
      </picture>
      <br /><sub>Tarjetas de Qué hacer / Qué evitar · 27 especificaciones en 5 grupos</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-system-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-system-light.webp" />
        <img src="./docs/assets/preview-system-light.webp" alt="Monocromo por defecto con contraste AAA y paletas OKLCH en vivo" width="100%" />
      </picture>
      <br /><sub>AAA 19.9:1 claro / 18.9:1 oscuro · paletas OKLCH en vivo</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-ai-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-ai-light.webp" />
        <img src="./docs/assets/preview-ai-light.webp" alt="Carga progresiva para agentes de código" width="100%" />
      </picture>
      <br /><sub>Carga solo lo que la tarea necesita · verificación sin conexión</sub>
    </td>
  </tr>
</table>

---

## Se revisa a sí mismo

Cincuenta y dos comprobaciones automáticas vigilan el contraste, las cajas anidadas, las animaciones bruscas, las áreas táctiles en móvil y los textos llenos de clichés antes de publicar nada. Esta es una ejecución real sin conexión sobre la tarjeta **Antes** de arriba, y de nuevo tras limpiarla:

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

- **Cómodo al mediodía y a medianoche.** Blanco puro y nítido (`#ffffff`) y obsidiana sin deslumbramiento (`#0a0a0b`) por defecto, con lienzos opcionales de arena cálida, pizarra fría y papel, además de 5 paletas de acento calibradas.
- **Pensado para inglés y chino desde el primer día.** Instrument Sans, Inter e IBM Plex Mono autohospedadas, junto con tipografías chinas elegibles (MiSans, HarmonyOS Sans, OPPO Sans), ajustadas para que el espaciado, el peso y el ritmo simplemente se sientan bien.
- **Un mismo espíritu en cada pantalla.** Bibliotecas completas para React 19 y Vue 3, CSS sin compilación para HTML y sitios de documentación, interfaz generativa restringida y exportaciones equivalentes de tokens para iOS, Android, Flutter, React Native, HarmonyOS y miniprogramas de WeChat.

---

## Úsalo con tu stack

Con la Skill instalada arriba (Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, OpenCode y DeepSeek Harness), solo tienes que pedir:

```text
Crea una página de facturación y configuración de equipo con Tone UI en modo claro y oscuro.
Sigue los 11 principios de diseño y verifica la página antes de terminar.
```

O instala componentes de React 19 directamente desde el registry `shadcn` v3:

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## Hablando claro

Tone UI no intenta ganar en todos los proyectos. Si buscas una personalidad visual llamativa, el mayor ecosistema de plugins o diez direcciones artísticas distintas partiendo de cero, otra herramienta te vendrá mejor. Escribimos dos comparativas directas sobre dónde destacan otras opciones y cuándo **no** elegir Tone UI:

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([En vivo ↗](https://tonenote.chendahuang.com/es/comparisons))
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)**

---

<details>
<summary><strong>Por dentro: CLI, Vue 3, Vanilla, nativo, GenUI, privacidad y desarrollo local</strong></summary>

### CLI de Skill sin conexión (`tone.mjs`)

Se ejecuta en local sin dependencias de npm (`Node.js 18+`; las comprobaciones en navegador requieren `Node.js 22+` y Chrome, Chromium o Edge locales). Nunca sube tu código fuente.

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

`check-update` consulta únicamente `/.well-known/skills/index.json` (intervalo mínimo de 10m, espera máxima de 2s y silencio dentro de `.git`) y nunca sobrescribe archivos salvo que pases `--update` (verificado con SHA-256). Desactívalo con `TONE_NO_UPDATE_CHECK=1`.

### Instaladores alternativos

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

### Tecnologías y niveles de entrega

| Tecnología                          | Aspectos destacados                                                                                                                                                                                         |
| :---------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**      | **234** elementos en el registry (**116** de UI atómica, **14** módulos, **10** bloques), `@tone-ui/sdk`, `@tone-ui/json-render` de **59 componentes** (construido sobre `@base-ui/react` + `motion/react`) |
| **Vue 3 / Nuxt**                    | **38** SFC oficiales (**43** elementos en `/r/tone-vue/registry.json`), puente Tailwind v4, composables OKLCH, GenUI y Takumi OG                                                                            |
| **Vanilla / HTMX / Docs / SolidJS** | `tone.min.css`, `tone-vanilla.js`, `tone-sdk.js`, `tone-inspector.js`, puentes para VitePress / Starlight / Fumadocs                                                                                        |
| **Nativo y miniprogramas**          | SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI y WeChat WXSS (`/r/tone/native/*`)                                                                                                         |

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

Añade `@tone` en `components.json` para instalaciones breves:

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

Endpoints principales (`https://tonenote.chendahuang.com`): `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json` (W3C DTCG) · `/packs/tone/figma-variables.json` · [Ejemplo OpenUI × AG-UI](./examples/openui-tone-ui/README.md).

### Desarrollo local

Requiere `Node.js >= 22` y `pnpm >= 10`.

```bash
pnpm install
pnpm run dev                            # Compila el registry y arranca el entorno local
pnpm run build:registry                 # Compila tokens, CSS, registry, tone.mjs y docs de IA
pnpm run validate:registry -- --strict  # Validación sin desvíos
pnpm run check                          # Verificación de tipos + oxlint + oxfmt + Vitest
pnpm run build                          # Compilación de producción + SSG en 10 idiomas
pnpm run test:e2e                       # Suite E2E de Playwright
pnpm run verify:gate                    # Control visual (16) y de movimiento (12) en navegador real
pnpm run deploy                         # Compilación completa, controles y despliegue en Cloudflare
```

### Documentación

- [Constitución de diseño (`DESIGN.md`)](./registry/systems/brands/tone/DESIGN.md) · [Fuente de los principios (`principles.ts`)](./packages/core/src/principles.ts) · [Registro de cambios](./CHANGELOG.md) · [Guía de contribución](./CONTRIBUTING.md)

</details>

---

## Agradecimientos

Apoyándonos con gratitud en el trabajo de [Oil UI](https://github.com/oil-oil/oil-ui), [Base UI](https://base-ui.com), [shadcn/ui](https://ui.shadcn.com), [shadcn-vue](https://www.shadcn-vue.com), [components.build](https://www.components.build), [Radix Colors](https://www.radix-ui.com/colors), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Emil Kowalski](https://emilkowal.ski), [Rauno Freiberg](https://rauno.me), [Vercel `json-render`](https://github.com/vercel-labs/json-render), [`skills.sh`](https://skills.sh), [Impeccable](https://github.com/pbakaus/impeccable), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [Lucide](https://lucide.dev), **Instrument Sans**, **Inter**, **IBM Plex Mono**, **MiSans VF**, **HarmonyOS Sans** y **OPPO Sans 4.0**. ([Créditos completos ↗](https://tonenote.chendahuang.com/es/about#acknowledgments))

---

<div align="center">

_Que cada pieza de software que publiquemos se sienta un poco menos ruidosa y un poco más respetuosa con quien está al otro lado de la pantalla._

[MIT](./LICENSE)

</div>
