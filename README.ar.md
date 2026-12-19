<div align="center" dir="rtl">

<a href="https://tonenote.chendahuang.com/ar">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="60" height="60" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**لا تدرّجات بنفسجية. لا عناوين فرعية للحشو.**

_نظام تصميم هادئ للإنسان ووكلاء البرمجة._

<p dir="ltr">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt.md">Português</a> ·
  <strong>العربية</strong>
</p>

<p dir="rtl">
  <a href="https://tonenote.chendahuang.com/ar">الموقع الرسمي ←</a> ·
  <a href="https://tonenote.chendahuang.com/ar/components">المكوّنات</a> ·
  <a href="https://tonenote.chendahuang.com/ar/system/principles">المبادئ الـ11</a> ·
  <a href="https://tonenote.chendahuang.com/ar/ai">للذكاء الاصطناعي</a>
</p>

<p dir="ltr">
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Latest Release" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/ar">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-overview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-overview-light.png" />
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI — لا تدرّجات بنفسجية. لا عناوين فرعية للحشو." width="100%" />
  </picture>
</a>

</div>

---

<div dir="rtl">

معظم البرامج التي نفتحها كل يوم صاخبة أكثر مما ينبغي.

نقاط تومض، وصناديق محشورة داخل صناديق، وتدرّجات لونية تستجدي الانتباه، وعناوين فرعية تعيد ترديد ما يقوله العنوان فوقها مباشرة. وحين يبني الذكاء الاصطناعي واجهة، فإنه يتشرّب هذا المتوسّط الصاخب، ثم ينثره في كل مكان.

**الأدوات الجيدة لا ينبغي أن تُتعبك.**

التحفّظ ليس برودًا ولا تقشّفًا. إنه أن تفتح شاشةً في ساعة متأخرة من الليل فتشعر أخيرًا بأن عينيك تستريحان. أن تجد ما جئت لأجله من دون أن تخوض في ركام من الشارات والشروحات. أن يمنحك الفراغ مساحةً للتفكير، بينما تسندك الصنعة المتقنة في صمت، من غير أن تطلب منك الالتفات إليها.

**والذوق الرفيع لا ينبغي أن يكون هشًّا.**

يستطيع مصمّم يعمل على مهل أن يجعل صفحةً واحدة تبدو سلسة بلا عناء. لكن الصعوبة الحقيقية تكمن في صون ذلك الهدوء حين تضيق المواعيد، وتكبر الفِرق، ويعيد وكلاء البرمجة كتابة عشر شاشات في ظهيرة واحدة.

لهذا بنينا **Tone UI (v1.3)**. صفّينا القرارات الباقية بعد حذف كل ما لا لزوم له في 11 مبدأً واضحًا، ولوحة محايدة نظيفة، وفحوصات في المتصفّح الحقيقي تحفظ التوازن — حتى لا تعني السرعة يومًا التفريط في الإتقان.

---

## 11 مبدأً للتصميم

> _بساطة بلا تبسيط مخلّ، وتحفّظ بلا صخب._

|    # |                  المبدأ |                                                                                                                                   ما نضعه نصب أعيننا |
| ---: | ----------------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------: |
| `01` |           **نصل أوكام** |                                                                                      إن كان حذف العنصر يُبقي المعنى واضحًا والمهمة يسيرة، فاتركه يمضي. |
| `02` |       **فصل الاهتمامات** |                                                                     دَع المستخدم ينصرف إلى الشيء الواحد الذي أمامه، وأبقِ اللافتات والضجيج خارج الغرفة. |
| `03` |            **الأهم أولًا** |                                              قرّب ما يُحتاج إليه أكثر برفق، ودَع الإعدادات المستنتجة تعمل في صمت، ولا تكشف الخيارات المتقدّمة إلا حين تُطلب. |
| `04` | **المساحة قبل الزخرفة** |                                           ابنِ العمق بالفراغ والمحاذاة والمتنفّس، لا بتكديس الصناديق داخل الصناديق. وادّخر الزجاج للطبقات التي تطفو حقًّا. |
| `05` |          **بؤرة واحدة** |                      اترك لكل شاشة بطلًا واحدًا: تسعون في المئة أرضية هادئة، وتسعة في المئة حبر واضح، وواحد في المئة على الأكثر للون الذي يستحق الانتباه. |
| `06` |         **البداهة أولًا** |                                                        حين يكفي الشكل أو الأيقونة المألوفة للشرح، الزَم الصمت. التصميم الجيد لا يحتاج إلى دليل استخدام. |
| `07` |          **نصوص واضحة** |                      اعرض الخيارات أمام الناس بدل اختبار ذاكرتهم. تجنّب العناوين الفرعية للحشو والنصوص الوهمية مثل `Acme`، وليقل كل زر بصدق ما يفعله. |
| `08` |      **الأعراف والاتّساق** |                                                        احترم العادات التي يثق بها الناس (`⌘K` و`Esc`). تعلّم شاشة واحدة، وستبدو التالية مألوفة كبيتك. |
| `09` |       **استجابة فورية** |                     كل فعل يستحق ردًّا سريعًا هادئًا يمكن مقاطعته (`≤ 250ms`). تبقى نقاط الارتكاز ثابتة، والأرقام لا ترتجف، وأزرار التحميل تحافظ على شكلها. |
| `10` |    **التسامح مع الخطأ** |              الجميع ينقر بالخطأ. تراجع عمّا يمكن التراجع عنه، وبيّن العواقب قبل ما لا يمكن التراجع عنه، واجعل كل خطأ وكل حالة فراغ تُشير إلى طريق للأمام. |
| `11` |      **إتاحة افتراضية** | وضوح في الظهيرة وفي منتصف الليل، ورفق بلوحة المفاتيح والإبهام وأدوات إدخال اللغات الصينية واليابانية والكورية (`CJK`) — لا ينبغي أن يُصارع أحد الواجهة. |

[تصفّح بطاقات «افعل / تجنّب» التفاعلية ←](https://tonenote.chendahuang.com/ar/system/principles)

---

## كيف تبدو التجربة

|                                  فاتح                                  |                                 داكن                                  |
| :--------------------------------------------------------------------: | :-------------------------------------------------------------------: |
| ![المكوّنات — الوضع الفاتح](./docs/assets/preview-components-light.png) | ![المكوّنات — الوضع الداكن](./docs/assets/preview-components-dark.png) |
|                    _194 عرضًا تفاعليًّا حيًّا للمكوّنات_                     |                        _عمق داكن هادئ بلا وهج_                         |
| ![المبادئ — الوضع الفاتح](./docs/assets/preview-principles-light.png)  | ![المبادئ — الوضع الداكن](./docs/assets/preview-principles-dark.png)  |
|                    _بطاقات «افعل / تجنّب» التفاعلية_                    |               _27 مواصفة ضمن نظام التصميم في 5 مجموعات_               |
|    ![الرموز — الوضع الفاتح](./docs/assets/preview-system-light.png)    |    ![الرموز — الوضع الداكن](./docs/assets/preview-system-dark.png)    |
|               _أحادي اللون افتراضيًّا · تباين AAA 19.9:1_                |          _الوضع الداكن · تباين AAA 18.9:1 وألوان OKLCH حيّة_           |
| ![للذكاء الاصطناعي — الوضع الفاتح](./docs/assets/preview-ai-light.png)  | ![للذكاء الاصطناعي — الوضع الداكن](./docs/assets/preview-ai-dark.png)  |
|                    _لا يُحمِّل إلا ما تحتاجه المهمة فعلًا_                    |                _فحوصات دون اتصال وموجّهات جاهزة للنسخ_                 |

---

## تفاصيل هادئة تبقى معك

- **مريح في الظهيرة وفي منتصف الليل.** أبيض نقي حادّ (`#ffffff`) وأسود أوبسيديان بلا وهج (`#0a0a0b`) افتراضيًّا، مع خيارات لخلفيات الرمل الدافئ والإردواز البارد وملمس الورق، بالإضافة إلى 5 لوحات ألوان إبراز معايرة بدقة.
- **مبني للإنجليزية والصينية منذ اليوم الأول.** خطوط مستضافة ذاتيًّا (`Instrument Sans` و`Inter` و`IBM Plex Mono`) وخطوط صينية قابلة للاختيار (`MiSans` و`HarmonyOS Sans` و`OPPO Sans`)، ضُبطت بحيث تنسجم المسافات والأوزان والإيقاع بسلاسة.
- **يراقب الانحراف قبل أن تُطلق عملك.** 52 فحصًا آليًّا تتابع التباين، والصناديق المتداخلة، والحركة المزعجة، ومساحات اللمس على الجوّال، والنصوص المبتذلة — حتى لا يبدّد التسرّع أو وكلاء البرمجة هدوء الواجهة في صمت.
- **روح واحدة على كل شاشة.** مكتبتان كاملتان لـ `React 19` و`Vue 3`، وملف `CSS` بلا خطوة بناء لصفحات HTML ومواقع التوثيق، وواجهة توليدية مقنّنة (`Generative UI`)، وتصدير رموز تصميم متطابقة لمنصّات `iOS` و`Android` و`Flutter` و`React Native` و`HarmonyOS` وبرامج `WeChat` المصغّرة.

---

## ابدأ خلال 30 ثانية

### مع وكيل البرمجة لديك

يعمل مع `Claude Code` و`Cursor` و`Codex` و`Antigravity` و`Windsurf` و`Cline` و`Roo Code` و`OpenCode` و`DeepSeek Harness`.

</div>

```bash
npx skills add realchendahuang/tonenote
```

<div dir="rtl">

ثم اطلب ببساطة ما تريد بناءه:

```text
ابنِ صفحة للفوترة وإعدادات الفريق باستخدام Tone UI في الوضعين الفاتح والداكن.
التزم بمبادئ التصميم الـ11، وتحقّق من الصفحة قبل الانتهاء.
```

### مع React وTailwind CSS

</div>

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

<div dir="rtl">

## كلمة صريحة

لا يسعى Tone UI إلى كسب كل مشروع. إن كنت تبحث عن شخصية بصرية جريئة وصاخبة، أو عن أوسع منظومة إضافات، أو عن عشرة توجّهات فنية متباينة من الصفر، فستخدمك أداة أخرى على نحو أفضل. كتبنا مقارنتين صريحتين تتناولان مواطن تفوّق الأدوات الأخرى — ومتى **لا** ينبغي اختيار Tone UI:

- **[Tone UI مقابل shadcn/ui وBase UI وOil UI وImpeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([عرض مباشر ↗](https://tonenote.chendahuang.com/ar/comparisons))
- **[Tone UI مقابل OpenUI وVercel `json-render` وGoogle A2UI وAG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)**

</div>

---

<details dir="rtl">
<summary><strong>ما تحت الغطاء: أداة CLI، وVue 3، وVanilla، والتطبيقات الأصلية، والخصوصية، والتطوير المحلي</strong></summary>

### أداة المهارات دون اتصال (`tone.mjs`)

تعمل محليًّا من دون أي تبعيات npm (`Node.js 18+`؛ وتستخدم فحوصات المتصفّح `Node.js 22+` ومتصفّح `Chrome/Chromium/Edge` المحلّي)، ولا ترفع شيفرتك المصدرية أبدًا.

<div dir="ltr">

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

</div>

تتحقّق أداة `check-update` فقط من `/.well-known/skills/index.json` (بفاصل تهدئة 10 دقائق، ومهلة 2 ثانية، وبصمت داخل `.git`)، ولا تستبدل أي ملف إلا إذا مرّرت `--update` (مع التحقّق عبر `SHA-256`). يمكنك تعطيلها عبر `TONE_NO_UPDATE_CHECK=1`.

### طرق تثبيت بديلة

<div dir="ltr">

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

</div>

### التقنيات ومستويات التوفير

|                                      التقنية |                                                                                                                                                                                            المحتوى |
| -------------------------------------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|               **React 19 + Tailwind CSS v4** | **234** عنصرًا في السجل (**116** مكوّن واجهة ذرّيًا، و**14** شريحة معيارية، و**10** قوالب كُتل)، و`@tone-ui/sdk`، و`@tone-ui/json-render` بـ **59 مكوّنًا** (مبنية على `@base-ui/react` + `motion/react`) |
|                             **Vue 3 / Nuxt** |                                                                **38** مكوّن SFC رسميًّا (**43** عنصرًا في `/r/tone-vue/registry.json`)، وجسر Tailwind v4، وComposables لألوان OKLCH، وGenUI، وTakumi OG |
| **Vanilla / HTMX / مواقع التوثيق / SolidJS** |                                                                                   `tone.min.css`، و`tone-vanilla.js`، و`tone-sdk.js`، و`tone-inspector.js`، وجسور VitePress / Starlight / Fumadocs |
|        **التطبيقات الأصلية والبرامج المصغّرة** |                                                                                            SwiftUI، وJetpack Compose، وFlutter، وReact Native، وHarmonyOS ArkUI، وWeChat WXSS (`/r/tone/native/*`) |

<div dir="ltr">

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# Native tokens
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

</div>

أضف `@tone` إلى `components.json` للتثبيت المختصر:

<div dir="ltr">

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

</div>

نقاط النهاية الأساسية (`https://tonenote.chendahuang.com`): `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json` (W3C DTCG) · `/packs/tone/figma-variables.json` · [مثال OpenUI × AG-UI](./examples/openui-tone-ui/README.md).

### التطوير المحلي

يتطلّب `Node.js >= 22` و`pnpm >= 10`.

<div dir="ltr">

```bash
pnpm install
pnpm run dev                            # Build registry & start local workbench
pnpm run build:registry                 # Compile tokens, CSS, registry, tone.mjs & AI docs
pnpm run validate:registry -- --strict  # Zero-drift validation
pnpm run check                          # Typecheck + oxlint + oxfmt + Vitest
pnpm run build                          # Production build + 10-locale SSG prerender
pnpm run test:e2e                       # Playwright E2E suite
pnpm run verify:gate                    # Real-browser visual (16) + motion (12) gate
pnpm run deploy                         # Full build, checks & Cloudflare deploy
```

</div>

### التوثيق

- [دستور التصميم (`DESIGN.md`)](./registry/systems/brands/tone/DESIGN.md) · [مصدر المبادئ (`principles.ts`)](./packages/core/src/principles.ts) · [سجل التغييرات](./CHANGELOG.md) · [المساهمة](./CONTRIBUTING.md)

</details>

---

<div dir="rtl">

## شكر وتقدير

يستند برفق إلى أكتاف [Oil UI](https://github.com/oil-oil/oil-ui)، و[Base UI](https://base-ui.com)، و[shadcn/ui](https://ui.shadcn.com)، و[shadcn-vue](https://www.shadcn-vue.com)، و[components.build](https://www.components.build)، و[Radix Colors](https://www.radix-ui.com/colors)، و[Apple HIG](https://developer.apple.com/design/human-interface-guidelines)، و[Emil Kowalski](https://emilkowal.ski)، و[Rauno Freiberg](https://rauno.me)، و[Vercel `json-render`](https://github.com/vercel-labs/json-render)، و[`skills.sh`](https://skills.sh)، و[Impeccable](https://github.com/pbakaus/impeccable)، و[Tailwind CSS v4](https://tailwindcss.com)، و[Motion](https://motion.dev)، و[Lucide](https://lucide.dev)، وخطوط **Instrument Sans** و**Inter** و**IBM Plex Mono** و**MiSans VF** و**HarmonyOS Sans** و**OPPO Sans 4.0**. ([قائمة الشكر الكاملة ↗](https://tonenote.chendahuang.com/ar/about#acknowledgments))

---

## تاريخ النجوم

</div>

<a href="https://www.star-history.com/#realchendahuang/tonenote&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
    <img alt="مخطّط تاريخ النجوم" src="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
  </picture>
</a>

---

<div align="center" dir="rtl">

_عسى أن تبدو كل قطعة برمجية نطلقها أقلّ صخبًا بقليل، وأكثر احترامًا للإنسان الجالس على الجانب الآخر من الشاشة._

[MIT](./LICENSE)

</div>
