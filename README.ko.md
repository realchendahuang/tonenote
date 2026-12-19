<div align="center">

<a href="https://tonenote.chendahuang.com/ko">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="56" height="56" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**보라색 그라데이션도, 구색 맞추기식 부제도 없습니다.**

_사람과 코딩 에이전트를 위한 고요한 디자인 시스템._

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <strong>한국어</strong> ·
  <a href="./README.de.md">Deutsch</a> ·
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

<a href="https://tonenote.chendahuang.com/ko">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-before-after-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-before-after-light.webp" />
    <img src="./docs/assets/hero-before-after-light.webp" alt="변경 전: 점검 오류 7건이 나온 흔한 AI 보라색 그라데이션 결제 카드. 변경 후: 오류 0건, AAA 19.9:1 명도 대비의 차분한 Tone UI 결제 화면." width="100%" />
  </picture>
</a>

</div>

```bash
npx skills add realchendahuang/tonenote
```

<p align="center">
  <a href="https://tonenote.chendahuang.com/ko">사이트 보기 →</a> ·
  <a href="https://tonenote.chendahuang.com/ko/components">194개 컴포넌트</a> ·
  <a href="https://tonenote.chendahuang.com/ko/system/principles">11가지 원칙</a> ·
  <a href="https://tonenote.chendahuang.com/ko/ai">AI 연동</a>
</p>

---

우리가 매일 열어 보는 소프트웨어는 대체로 너무 시끄럽습니다.

깜빡이는 알림 점, 상자 안에 또 들어앉은 상자, 시선을 끌려고 애쓰는 그라데이션, 바로 위 제목을 그대로 되풀이하는 부제까지. AI가 화면을 만들 때도 인터넷에서 흔히 보이는 그 요란한 평균을 배워 곳곳에 옮겨 놓습니다.

**좋은 도구는 사람을 지치게 해서는 안 됩니다.**

절제는 차갑지도, 앙상하지도 않습니다. 늦은 밤 화면을 열었을 때 눈이 비로소 편해지는 느낌입니다. 배지와 설명 문구 사이를 헤매지 않고도 하려던 일을 곧바로 찾아내는 감각입니다. 여백이 생각을 쉬게 해 주는 동안, 묵묵한 만듦새가 스스로를 내세우지 않고 사용자를 조용히 받쳐 주는 일입니다.

**그리고 좋은 취향은 그리 쉽게 무너져서는 안 됩니다.**

혼자 천천히 다듬으면 한 페이지는 얼마든지 담백하게 만들 수 있습니다. 어려운 것은 마감이 코앞일 때, 팀이 커질 때, 코딩 에이전트가 오후 한나절에 화면 열 개를 고쳐 쓸 때도 그 고요함을 끝까지 지킬 수 있는가입니다.

**Tone UI v1.3**은 그 고민에서 출발했습니다. 덜어낼 것을 다 덜어낸 뒤 남은 판단을 11가지 담백한 원칙과 정돈된 무채색 캔버스, 그리고 실제 브라우저 검증으로 다듬었습니다. 빠르게 움직이더라도 정성까지 포기하지 않도록 기준을 지켜 주는 도구입니다.

---

## 11가지 디자인 원칙

> _단순하되 허술하지 않게, 절제하되 요란하지 않게._

| #    | 원칙                 | 마음에 새기는 것                                                                                                                                                                 |
| :--- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `01` | **오컴의 면도날**    | 빼도 뜻이 흐려지지 않고 쓰임새가 그대로라면, 미련 없이 덜어냅니다.                                                                                                               |
| `02` | **관심사 분리**      | 눈앞의 한 가지 일에만 머물게 합니다. 배너와 바깥 소음은 문밖에 둡니다.                                                                                                           |
| `03` | **핵심 우선**        | 자주 쓰는 것은 손 닿는 곳에 가만히 두고, 추론할 수 있는 기본값은 조용히 처리합니다. 고급 옵션은 필요할 때만 엽니다.                                                              |
| `04` | **테두리보다 여백**  | 상자를 겹겹이 쌓는 대신 여백과 정렬, 숨 쉴 공간으로 깊이를 만듭니다. 유리 질감은 실제로 떠 있는 층에만 남깁니다.                                                                 |
| `05` | **단일 초점**        | 한 화면의 주인공은 하나로 둡니다. 90%의 고요한 바탕, 9%의 선명한 먹빛, 그리고 정말 중요한 곳에만 최대 1%의 색을 씁니다.                                                          |
| `06` | **직관 우선**        | 형태나 익숙한 아이콘만으로 뜻이 통한다면 굳이 덧붙이지 않습니다. 좋은 디자인에 사용 설명서는 필요하지 않습니다.                                                                  |
| `07` | **명확한 문구**      | 기억을 시험하는 대신 선택지를 눈앞에 펼쳐 보입니다. 구색 맞추기식 부제나 `Acme` 같은 가짜 문구는 빼고, 모든 버튼은 하는 일을 있는 그대로 말합니다.                               |
| `08` | **익숙함과 일관성**  | 사람들이 이미 신뢰하는 습관(`⌘K`, `Esc`)을 존중합니다. 한 화면을 익히면 다음 화면도 자연스럽게 손에 익습니다.                                                                    |
| `09` | **즉각적인 피드백**  | 모든 동작에는 빠르고 차분하며 언제든 중단할 수 있는 반응(`≤ 250ms`)이 따릅니다. 기준 위치는 흔들리지 않고, 숫자는 떨리지 않으며, 로딩 중인 버튼은 원래 모양을 지킵니다.          |
| `10` | **실수에 대한 관용** | 누구든 잘못 누를 수 있습니다. 되돌릴 수 있는 일은 되돌릴 길을 열어 두고, 되돌릴 수 없는 일은 결과를 먼저 알립니다. 오류 화면과 빈 화면에도 언제나 다음으로 나아갈 길을 남깁니다. |
| `11` | **기본 접근성**      | 한낮에도 한밤중에도 선명하고, 키보드와 엄지손가락, 한중일 입력기 모두에 너그럽습니다. 누구도 화면과 씨름할 필요는 없습니다.                                                      |

[권장 / 지양 사례 카드를 직접 넘겨 보기 →](https://tonenote.chendahuang.com/ko/system/principles)

---

## 이런 느낌입니다

_각 스크린샷은 GitHub 라이트·다크 테마에 맞춰 자동으로 바뀝니다._

<a href="https://tonenote.chendahuang.com/ko/showcase">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-showcase-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-showcase-light.webp" />
    <img src="./docs/assets/preview-showcase-light.webp" alt="Tone UI로 만든 실제 앱" width="100%" />
  </picture>
</a>

<p align="center"><sub>Tone UI로 만든 실제 사이트와 앱 · <a href="https://tonenote.chendahuang.com/ko/showcase">쇼케이스 보기 →</a><br />Tone UI로 만든 프로젝트가 있다면 <a href="https://github.com/realchendahuang/tonenote/issues/new?template=submit-showcase.yml">쇼케이스 제출하기 →</a> · <a href="https://tonenote.chendahuang.com/ko/showcase#submit">제출 방법</a></sub></p>

<table>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-components-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-components-light.webp" />
        <img src="./docs/assets/preview-components-light.webp" alt="직접 눌러 볼 수 있는 컴포넌트 데모 194종" width="100%" />
      </picture>
      <br /><sub>직접 눌러 볼 수 있는 컴포넌트 데모 194종</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-principles-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-principles-light.webp" />
        <img src="./docs/assets/preview-principles-light.webp" alt="권장 / 지양 사례 카드와 27개 디자인 규격" width="100%" />
      </picture>
      <br /><sub>권장 / 지양 카드 · 5개 그룹 27개 디자인 규격</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-system-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-system-light.webp" />
        <img src="./docs/assets/preview-system-light.webp" alt="기본 무채색과 AAA 명도 대비, 실시간 OKLCH 팔레트" width="100%" />
      </picture>
      <br /><sub>AAA 19.9:1 라이트 / 18.9:1 다크 · 실시간 OKLCH 팔레트</sub>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-ai-dark.webp" />
        <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-ai-light.webp" />
        <img src="./docs/assets/preview-ai-light.webp" alt="코딩 에이전트를 위한 점진적 정보 공개" width="100%" />
      </picture>
      <br /><sub>작업에 필요한 내용만 불러옵니다 · 오프라인 검증</sub>
    </td>
  </tr>
</table>

---

## 스스로 점검합니다

배포 전에 52가지 자동 점검이 명도 대비, 중첩된 테두리, 거슬리는 모션, 터치 영역, 상투적인 문구를 살핍니다. 위 **변경 전** 카드에 오프라인 감사를 실제로 돌린 결과와, 정리한 뒤 다시 돌린 결과입니다.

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

- **한낮에도, 한밤중에도 편안합니다.** 기본은 맑은 순백(`#ffffff`)과 눈부심 없는 흑요석(`#0a0a0b`)입니다. 취향에 따라 따뜻한 모래빛, 차분한 슬레이트, 종이 캔버스와 균형 있게 다듬은 강조색 팔레트 5종을 고를 수 있습니다.
- **처음부터 영어와 중국어 조판을 함께 고려했습니다.** Instrument Sans, Inter, IBM Plex Mono를 자체 호스팅하고 MiSans, HarmonyOS Sans, OPPO Sans 중 원하는 중문 서체를 고를 수 있도록 구성해, 자간과 굵기, 호흡이 자연스럽게 어우러집니다.
- **하나의 결로 모든 화면을 잇습니다.** React 19 및 Vue 3 라이브러리, 별도 빌드 없이 쓰는 HTML·문서 사이트용 CSS, 제약을 갖춘 Generative UI는 물론 iOS, Android, Flutter, React Native, HarmonyOS, 위챗 미니프로그램용 토큰 내보내기까지 지원합니다.

---

## 쓰는 스택에 맞춰 시작하기

위에서 Skill을 설치했다면(Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, OpenCode, DeepSeek Harness) 바로 요청하시면 됩니다.

```text
Tone UI로 라이트 모드와 다크 모드를 모두 지원하는 결제 및 팀 설정 페이지를 만들어 주세요.
11가지 디자인 원칙을 지키고, 작업을 마치기 전에 페이지 상태를 직접 검증해 주세요.
```

또는 `shadcn` v3 레지스트리로 React 19 컴포넌트를 직접 설치할 수도 있습니다.

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## 솔직한 이야기

Tone UI가 모든 프로젝트에 정답은 아닙니다. 강렬한 시각적 개성, 가장 큰 플러그인 생태계, 혹은 백지에서 열 가지 전혀 다른 아트 디렉션을 펼치는 작업이라면 다른 도구가 훨씬 잘 맞습니다. 다른 도구가 더 앞서는 지점과 **Tone UI를 고르지 않는 편이 나은 경우**를 두 편의 솔직한 비교 문서로 정리해 두었습니다.

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([웹에서 보기 ↗](https://tonenote.chendahuang.com/ko/comparisons))
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)**

---

<details>
<summary><strong>자세히 보기: CLI, Vue 3, Vanilla, 네이티브, GenUI, 개인정보 보호 및 로컬 개발</strong></summary>

### 오프라인 Skill CLI (`tone.mjs`)

별도 npm 의존성 없이 로컬에서 실행되며(`Node.js 18+`, 브라우저 검증은 `Node.js 22+`와 로컬 Chrome/Chromium/Edge 사용) 소스 코드는 절대 외부로 업로드하지 않습니다.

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

`check-update`는 `/.well-known/skills/index.json`만 확인하며(10분 간격 제한, 2초 타임아웃, `.git` 내부에서는 조용히 생략), `--update` 옵션을 직접 주지 않는 한 파일을 덮어쓰지 않습니다(SHA-256 검증). `TONE_NO_UPDATE_CHECK=1`로 끌 수 있습니다.

### 다른 설치 방법

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

### 기술 스택 및 제공 범위

| 스택                                | 주요 구성                                                                                                                                                                         |
| :---------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**      | 레지스트리 **234**개(**116**개 원자 UI, **14**개 모듈 슬라이스, **10**개 블록), `@tone-ui/sdk`, **59개 컴포넌트** `@tone-ui/json-render` (`@base-ui/react` + `motion/react` 기반) |
| **Vue 3 / Nuxt**                    | 공식 SFC **38**개(`/r/tone-vue/registry.json` 기준 **43**개 항목), Tailwind v4 브리지, OKLCH 컴포저블, GenUI, Takumi OG                                                           |
| **Vanilla / HTMX / 문서 / SolidJS** | `tone.min.css`, `tone-vanilla.js`, `tone-sdk.js`, `tone-inspector.js`, VitePress / Starlight / Fumadocs 브리지                                                                    |
| **네이티브 및 미니프로그램**        | SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, 위챗 WXSS (`/r/tone/native/*`)                                                                                  |

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# 네이티브 토큰
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

`components.json`에 `@tone`을 추가하면 짧게 설치할 수 있습니다.

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

주요 엔드포인트(`https://tonenote.chendahuang.com`): `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json` (W3C DTCG) · `/packs/tone/figma-variables.json` · [OpenUI × AG-UI 예제](./examples/openui-tone-ui/README.md).

### 로컬 개발

`Node.js >= 22`와 `pnpm >= 10`이 필요합니다.

```bash
pnpm install
pnpm run dev                            # 레지스트리 빌드 및 로컬 워크벤치 시작
pnpm run build:registry                 # 토큰, CSS, 레지스트리, tone.mjs 및 AI 문서 컴파일
pnpm run validate:registry -- --strict  # 드리프트 제로 검증
pnpm run check                          # 타입 검사 + oxlint + oxfmt + Vitest
pnpm run build                          # 프로덕션 빌드 + 10개 언어 SSG 사전 렌더링
pnpm run test:e2e                       # Playwright E2E 테스트
pnpm run verify:gate                    # 실제 브라우저 시각(16) + 모션(12) 게이트
pnpm run deploy                         # 전체 빌드, 검증 및 Cloudflare 배포
```

### 문서

- [디자인 헌법(`DESIGN.md`)](./registry/systems/brands/tone/DESIGN.md) · [원칙 원본(`principles.ts`)](./packages/core/src/principles.ts) · [변경 이력](./CHANGELOG.md) · [기여 안내](./CONTRIBUTING.md)

</details>

---

## 감사의 말

[Oil UI](https://github.com/oil-oil/oil-ui), [Base UI](https://base-ui.com), [shadcn/ui](https://ui.shadcn.com), [shadcn-vue](https://www.shadcn-vue.com), [components.build](https://www.components.build), [Radix Colors](https://www.radix-ui.com/colors), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Emil Kowalski](https://emilkowal.ski), [Rauno Freiberg](https://rauno.me), [Vercel `json-render`](https://github.com/vercel-labs/json-render), [`skills.sh`](https://skills.sh), [Impeccable](https://github.com/pbakaus/impeccable), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [Lucide](https://lucide.dev), **Instrument Sans**, **Inter**, **IBM Plex Mono**, **MiSans VF**, **HarmonyOS Sans**, **OPPO Sans 4.0**의 어깨 위에 조용히 서서 만들었습니다. ([전체 크레딧 보기 ↗](https://tonenote.chendahuang.com/ko/about#acknowledgments))

---

<div align="center">

_우리가 세상에 내놓는 모든 소프트웨어가 조금은 덜 요란하고, 화면 너머의 사람을 조금 더 존중하기를 바랍니다._

[MIT](./LICENSE)

</div>
