import {
  ToneDateRangePicker,
  ToneFieldGroup,
  ToneFilterBar,
  type ToneDateRange,
  type ToneFilterRule,
} from "@registry/systems/brands/tone/modules/patterns";
import { isImeComposing } from "@registry/systems/brands/tone/modules/runtime";
import { ToneArcSlider } from "@registry/systems/brands/tone/modules/ui/arc-slider";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCalendar } from "@registry/systems/brands/tone/modules/ui/calendar";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneCheckboxGroup } from "@registry/systems/brands/tone/modules/ui/checkbox-group";
import {
  ToneColorPicker,
  type ToneColorFormat,
} from "@registry/systems/brands/tone/modules/ui/color-picker";
import { ToneCombobox } from "@registry/systems/brands/tone/modules/ui/combobox";
import { ToneDatePicker } from "@registry/systems/brands/tone/modules/ui/date-picker";
import {
  ToneField,
  ToneFieldDescription,
  ToneFieldError,
  ToneFieldLabel,
} from "@registry/systems/brands/tone/modules/ui/field";
import {
  ToneFileDropzone,
  type ToneUploadFile,
} from "@registry/systems/brands/tone/modules/ui/file-dropzone";
import { ToneFieldset, ToneForm } from "@registry/systems/brands/tone/modules/ui/form";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import {
  ToneInputGroup,
  ToneInputGroupAddon,
  ToneInputGroupText,
} from "@registry/systems/brands/tone/modules/ui/input-group";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneLabel } from "@registry/systems/brands/tone/modules/ui/label";
import {
  ToneMentionInput,
  type ToneMentionItem,
} from "@registry/systems/brands/tone/modules/ui/mention-input";
import { ToneNumberField } from "@registry/systems/brands/tone/modules/ui/number-field";
import { ToneOtpInput } from "@registry/systems/brands/tone/modules/ui/otp-input";
import { TonePresetTileGroup } from "@registry/systems/brands/tone/modules/ui/preset-tile";
import { ToneRadioGroup } from "@registry/systems/brands/tone/modules/ui/radio-group";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneSignaturePad } from "@registry/systems/brands/tone/modules/ui/signature-pad";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneTagInput } from "@registry/systems/brands/tone/modules/ui/tag-input";
import { ToneTextarea } from "@registry/systems/brands/tone/modules/ui/textarea";
import {
  ToneDateTimePicker,
  ToneTimePicker,
} from "@registry/systems/brands/tone/modules/ui/time-picker";
import { ToneToggle } from "@registry/systems/brands/tone/modules/ui/toggle";
import { ToneTransfer } from "@registry/systems/brands/tone/modules/ui/transfer";
import {
  ToneCascader,
  ToneTreeSelect,
  type ToneCascaderOption,
  type ToneTreeSelectNode,
} from "@registry/systems/brands/tone/modules/ui/tree-select";
import type { Locale } from "@tonenote/core";
import {
  Armchair,
  Bold,
  ChevronLeft,
  ChevronRight,
  Code2,
  Italic,
  Mail,
  Moon,
  Plus,
  Search,
  Sun,
  Sunrise,
  Sunset,
  Upload,
  X,
} from "lucide-react";
import * as React from "react";
import { resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ALDER_BRAND, ALDER_MEMBERS } from "./demo-universe";
import type { ComponentDocEntry } from "./types";

type HeavyRichTextModule = typeof import("./heavy-demos-rich-text");

let heavyRichTextPromise: Promise<HeavyRichTextModule> | null = null;
let resolvedHeavyRichText: HeavyRichTextModule | null = null;

export function preloadHeavyDemosRichText(): Promise<HeavyRichTextModule> {
  if (resolvedHeavyRichText) return Promise.resolve(resolvedHeavyRichText);
  if (!heavyRichTextPromise) {
    heavyRichTextPromise = import("./heavy-demos-rich-text")
      .then((mod) => {
        resolvedHeavyRichText = mod;
        return mod;
      })
      .catch((err) => {
        heavyRichTextPromise = null;
        throw err;
      });
  }
  return heavyRichTextPromise;
}

const LazyRichTextEditorDemo = React.lazy(() =>
  preloadHeavyDemosRichText().then((m) => ({ default: m.RichTextEditorHeavyDemo }))
);

function InputDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const inputId = React.useId();
  const composingRef = React.useRef(false);
  const [email, setEmail] = React.useState("");
  const [size, setSize] = React.useState<"sm" | "md" | "lg">("md");
  const [disabled, setDisabled] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [subscribed, setSubscribed] = React.useState(false);

  const submitEmail = () => {
    if (disabled) return;
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError(t("请输入有效邮箱地址", "Enter a valid email address"));
      setSubscribed(false);
      return;
    }
    setError(null);
    setSubscribed(true);
  };

  return (
    <div className="w-full max-w-md space-y-3 py-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneLabel htmlFor={inputId}>{t("电子邮箱", "Email")}</ToneLabel>
        <div className="flex items-center gap-1.5">
          <ToneSegmentedControl
            size="sm"
            locale={locale}
            value={size}
            onChange={setSize}
            ariaLabel={t("输入框尺寸", "Input size")}
            options={[
              { value: "sm", label: "sm" },
              { value: "md", label: "md" },
              { value: "lg", label: "lg" },
            ]}
          />
          <ToneToggle
            size="sm"
            variant="outline"
            pressed={disabled}
            onPressedChange={setDisabled}
            className="h-7 px-2 text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            {t("禁用", "Disabled")}
          </ToneToggle>
        </div>
      </div>
      <div className="flex items-start gap-2.5">
        <div className="min-w-0 flex-1">
          <ToneInput
            id={inputId}
            locale={locale}
            type="email"
            size={size}
            disabled={disabled}
            error={error}
            value={email}
            onCompositionStart={() => {
              composingRef.current = true;
            }}
            onCompositionEnd={() => {
              composingRef.current = false;
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !composingRef.current && !isImeComposing(e)) {
                e.preventDefault();
                submitEmail();
              }
            }}
            onChange={(e) => {
              setEmail(e.target.value);
              if (subscribed) setSubscribed(false);
              if (error) setError(null);
            }}
            leadingIcon={<Mail className="h-4 w-4" />}
            clearable
            onClear={() => {
              setEmail("");
              setError(null);
              setSubscribed(false);
            }}
            placeholder={ALDER_MEMBERS[0].email}
          />
        </div>
        <ToneButton
          variant={subscribed ? "secondary" : "primary"}
          size={size === "lg" ? "md" : size}
          disabled={disabled}
          className="shrink-0"
          onClick={submitEmail}
        >
          {subscribed ? t("已订阅", "Subscribed") : t("订阅", "Subscribe")}
        </ToneButton>
      </div>
    </div>
  );
}

function InputGroupDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [slug, setSlug] = React.useState<string>(ALDER_BRAND.subdomain);
  return (
    <div className="w-full max-w-sm space-y-3">
      <ToneInputGroup>
        <ToneInputGroupAddon align="inline-start">
          <ToneInputGroupText>https://</ToneInputGroupText>
        </ToneInputGroupAddon>
        <ToneInput
          locale={locale}
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          aria-label="Subdomain"
        />
        <ToneInputGroupAddon align="inline-end">
          <ToneInputGroupText>.tonenote.app</ToneInputGroupText>
        </ToneInputGroupAddon>
      </ToneInputGroup>
      <ToneInputGroup>
        <ToneInputGroupAddon align="inline-start">
          <ToneInputGroupText>$</ToneInputGroupText>
        </ToneInputGroupAddon>
        <ToneInput locale={locale} defaultValue="483.90" aria-label={t("金额", "Amount")} />
        <ToneInputGroupAddon align="inline-end">
          <ToneInputGroupText>USD</ToneInputGroupText>
        </ToneInputGroupAddon>
      </ToneInputGroup>
    </div>
  );
}

function TextareaDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const textareaId = React.useId();
  const composingRef = React.useRef(false);
  const defaultText = t(
    "产品手册与 API 指南已开启双语同步，审阅批注支持实时归档与回溯。",
    "Product handbook and API guide sync in two languages with live review archiving."
  );
  const prevDefaultRef = React.useRef(defaultText);
  const [text, setText] = React.useState(defaultText);
  const [size, setSize] = React.useState<"sm" | "md" | "lg">("md");
  const [disabled, setDisabled] = React.useState(false);

  React.useEffect(() => {
    const prevDefault = prevDefaultRef.current;
    if (prevDefault !== defaultText) {
      setText((prev) => (prev === prevDefault ? defaultText : prev));
      prevDefaultRef.current = defaultText;
    }
  }, [defaultText]);

  const errorMessage =
    text.trim().length > 0 && text.trim().length < 6
      ? t("备注至少需要 6 个字符", "Enter at least 6 characters")
      : undefined;

  return (
    <div className="w-full max-w-md space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneLabel htmlFor={textareaId}>{t("版本发布备注", "Release note")}</ToneLabel>
        <div className="flex items-center gap-1.5">
          <ToneSegmentedControl
            size="sm"
            locale={locale}
            value={size}
            onChange={setSize}
            ariaLabel={t("文本域尺寸", "Textarea size")}
            options={[
              { value: "sm", label: "sm" },
              { value: "md", label: "md" },
              { value: "lg", label: "lg" },
            ]}
          />
          <ToneToggle
            size="sm"
            variant="outline"
            pressed={disabled}
            onPressedChange={setDisabled}
            className="h-7 px-2 text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            {t("禁用", "Disabled")}
          </ToneToggle>
          <ToneButton variant="ghost" size="xs" disabled={disabled} onClick={() => setText("")}>
            {t("清空", "Clear")}
          </ToneButton>
        </div>
      </div>
      <ToneTextarea
        id={textareaId}
        size={size}
        disabled={disabled}
        error={errorMessage}
        rows={3}
        maxLength={160}
        showCount
        value={text}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onCompositionEnd={() => {
          composingRef.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (composingRef.current || isImeComposing(e))) {
            e.preventDefault();
          }
        }}
        onChange={(e) => setText(e.target.value)}
        placeholder={t("输入本次更新说明...", "Write a concise release note...")}
      />
    </div>
  );
}

function NumberFieldDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [qty, setQty] = React.useState<number | null>(36);
  return (
    <div className="w-full max-w-[240px] space-y-2">
      <ToneNumberField
        value={qty}
        onValueChange={setQty}
        min={1}
        max={128}
        step={1}
        scrub
        label={t("活跃文档（拖动标签可调数）", "Active docs (drag label to scrub)")}
        suffix={t("篇", "docs")}
        locale={locale}
      />
    </div>
  );
}

function CheckboxDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [remember, setRemember] = React.useState(true);
  const [updates, setUpdates] = React.useState(false);
  const [partial, setPartial] = React.useState<boolean | "indeterminate">("indeterminate");
  const [size, setSize] = React.useState<"sm" | "md" | "lg">("md");
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 py-4">
      <div className="flex justify-end">
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          value={size}
          onChange={setSize}
          ariaLabel={t("复选框尺寸", "Checkbox size")}
          options={[
            { value: "sm", label: "sm" },
            { value: "md", label: "md" },
            { value: "lg", label: "lg" },
          ]}
        />
      </div>
      <ToneCheckbox
        size={size}
        checked={remember}
        onCheckedChange={setRemember}
        label={t("记住此设备", "Remember this device")}
      />
      <ToneCheckbox
        size={size}
        checked={updates}
        onCheckedChange={setUpdates}
        label={t("自动同步外观偏好", "Sync optical preferences")}
      />
      <ToneCheckbox
        size={size}
        checked={partial}
        onCheckedChange={(next) => setPartial(next)}
        label={t("同步子文档目录（半选）", "Sync nested folders (mixed)")}
      />
      <ToneCheckbox
        size={size}
        checked
        disabled
        label={t("强制两步验证（策略锁定）", "Require 2FA (locked)")}
      />
    </div>
  );
}

function CheckboxGroupDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [selected, setSelected] = React.useState<string[]>(["sync", "mentions"]);
  return (
    <div className="w-full max-w-sm">
      <ToneCheckboxGroup
        value={selected}
        onValueChange={setSelected}
        variant="cards"
        locale={locale}
        label={t("订阅通知频道", "Notification channels")}
        options={[
          { value: "sync", label: t("文档同步", "Doc sync") },
          { value: "mentions", label: t("评论提及", "Mentions") },
          { value: "digest", label: t("版本周报", "Release digest") },
        ]}
      />
    </div>
  );
}

function RadioGroupDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [val, setVal] = React.useState<"light" | "dark" | "system">("light");
  return (
    <div className="w-full max-w-sm">
      <ToneRadioGroup
        value={val}
        onValueChange={setVal}
        variant="cards"
        locale={locale}
        options={[
          { value: "light", label: t("浅色", "Light") },
          { value: "dark", label: t("深色", "Dark") },
          { value: "system", label: t("跟随系统", "System") },
        ]}
      />
    </div>
  );
}

function SwitchDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [enabled, setEnabled] = React.useState(true);
  const [autosave, setAutosave] = React.useState(false);
  return (
    <div className="flex w-full max-w-xs flex-col gap-3.5 py-4">
      <ToneSwitch
        locale={locale}
        checked={enabled}
        onCheckedChange={setEnabled}
        label={t("通知", "Notifications")}
      />
      <ToneSwitch
        locale={locale}
        tone="accent"
        checked={autosave}
        onCheckedChange={setAutosave}
        label={t("自动保存草稿", "Auto-save drafts")}
      />
      <ToneSwitch
        locale={locale}
        checked
        disabled
        label={t("端到端加密（已锁定）", "E2E encryption (locked)")}
      />
    </div>
  );
}

function SliderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const sliderId = React.useId();
  const [ratio, setRatio] = React.useState(64);
  const [disabled, setDisabled] = React.useState(false);
  return (
    <div className="w-full max-w-sm space-y-3 py-4">
      <div className="flex items-center justify-between gap-2 text-sm">
        <ToneLabel htmlFor={sliderId}>{t("阅读区亮度", "Reading brightness")}</ToneLabel>
        <div className="flex items-center gap-2">
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <ToneRollingNumber
              locale={locale}
              value={ratio}
              decimals={0}
              suffix="%"
              stagger={false}
            />
          </span>
          <ToneToggle
            size="sm"
            variant="outline"
            pressed={disabled}
            onPressedChange={setDisabled}
            className="h-7 px-2 text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            {t("禁用", "Disabled")}
          </ToneToggle>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Moon className="h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]" />
        <div className="min-w-0 flex-1">
          <ToneSlider
            id={sliderId}
            value={ratio}
            onValueChange={setRatio}
            disabled={disabled}
            min={0}
            max={100}
            showValue={false}
            showDragTooltip={false}
            aria-label={t("阅读区亮度", "Reading brightness")}
          />
        </div>
        <Sun className="h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]" />
      </div>
    </div>
  );
}

function ArcSliderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [level, setLevel] = React.useState(72);
  const kelvin = 2700 + Math.round((level / 100) * 2800);
  const warmthLabel =
    level < 35
      ? t("暖烛微光", "Warm Candle")
      : level < 75
        ? t("柔和日光", "Soft Sun")
        : t("清澈日光", "Crisp Daylight");

  return (
    <div className="flex w-full max-w-xs flex-col items-center py-2">
      <div className="tone-telemetry-num text-[length:calc(44px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
        <ToneRollingNumber locale={locale} value={level} decimals={0} suffix="%" stagger={false} />
      </div>
      <div className="mt-1.5 inline-flex items-center gap-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        <span className="tone-tabular inline-flex items-baseline gap-1">
          <ToneRollingNumber
            locale={locale}
            value={kelvin}
            decimals={0}
            suffix="K"
            stagger={false}
          />
          <span>· {warmthLabel}</span>
        </span>
      </div>
      <div className="mt-3">
        <ToneArcSlider
          value={level}
          onValueChange={setLevel}
          min={0}
          max={100}
          ticks={21}
          width={220}
          showDragTooltip
          formatValue={(v) => `${v}%`}
          aria-label={t("亮度调节", "Brightness")}
          startIcon={<Moon className="h-3.5 w-3.5" />}
          endIcon={<Sun className="h-3.5 w-3.5" />}
        />
      </div>
    </div>
  );
}

function PresetTileDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const labelId = React.useId();
  const [preset, setPreset] = React.useState<"morning" | "focus" | "lounge" | "dusk">("morning");
  return (
    <div className="w-full max-w-sm space-y-2">
      <ToneLabel id={labelId}>{t("空间预设", "Room presets")}</ToneLabel>
      <TonePresetTileGroup
        value={preset}
        onValueChange={setPreset}
        columns={4}
        tone="warm"
        locale={locale}
        ariaLabel={t("空间预设", "Room presets")}
        options={[
          {
            value: "morning",
            label: t("晨光", "Morning"),
            icon: <Sunrise className="h-4 w-4" />,
          },
          { value: "focus", label: t("专注", "Focus"), icon: <Sun className="h-4 w-4" /> },
          {
            value: "lounge",
            label: t("休憩", "Lounge"),
            icon: <Armchair className="h-4 w-4" />,
          },
          { value: "dusk", label: t("暮色", "Dusk"), icon: <Sunset className="h-4 w-4" /> },
        ]}
      />
    </div>
  );
}

function SelectDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const selectId = React.useId();
  const [speed, setSpeed] = React.useState("standard");
  const [size, setSize] = React.useState<"sm" | "md" | "lg">("md");
  const [disabled, setDisabled] = React.useState(false);
  const [showError, setShowError] = React.useState(false);
  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneLabel htmlFor={selectId}>{t("配送方式", "Delivery")}</ToneLabel>
        <div className="flex items-center gap-1.5">
          <ToneSegmentedControl
            size="sm"
            locale={locale}
            value={size}
            onChange={setSize}
            ariaLabel={t("选择器尺寸", "Select size")}
            options={[
              { value: "sm", label: "sm" },
              { value: "md", label: "md" },
              { value: "lg", label: "lg" },
            ]}
          />
          <ToneToggle
            size="sm"
            variant="outline"
            pressed={disabled}
            onPressedChange={setDisabled}
            className="h-7 px-2 text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            {t("禁用", "Disabled")}
          </ToneToggle>
          <ToneToggle
            size="sm"
            variant="outline"
            pressed={showError}
            onPressedChange={setShowError}
            className="h-7 px-2 text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            {t("错误态", "Error")}
          </ToneToggle>
        </div>
      </div>
      <ToneSelect
        id={selectId}
        locale={locale}
        size={size}
        disabled={disabled}
        error={showError ? t("请选择可用配送方式", "Choose an available method") : undefined}
        value={speed}
        onValueChange={(next) => {
          setSpeed(next);
          if (showError) setShowError(false);
        }}
        placeholder={t("选择配送速度", "Choose a speed")}
        options={[
          { value: "standard", label: t("标准配送", "Standard") },
          { value: "express", label: t("极速达", "Express") },
          { value: "same-day", label: t("当日达", "Same day") },
          {
            value: "pickup",
            label: t("门店自提（今日休息）", "Pickup (closed today)"),
            disabled: true,
          },
        ]}
      />
    </div>
  );
}

function ComboboxDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const comboId = React.useId();
  const [val, setVal] = React.useState<string | string[]>("tokyo");
  const latencyMap: Record<string, string> = {
    tokyo: "18 ms · 12 PoPs",
    singapore: "24 ms · 8 PoPs",
    frankfurt: "31 ms · 14 PoPs",
    virginia: "22 ms · 22 PoPs",
  };
  const selectedKey = Array.isArray(val) ? (val[0] ?? "tokyo") : val;
  return (
    <div className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between text-sm">
        <ToneLabel htmlFor={comboId}>{t("主同步区域", "Primary sync region")}</ToneLabel>
        <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {latencyMap[selectedKey] ?? "18 ms"}
        </span>
      </div>
      <ToneCombobox
        id={comboId}
        locale={locale}
        value={val}
        onChange={setVal}
        placeholder={t("选择区域", "Select region")}
        searchPlaceholder={t("搜索区域...", "Filter regions...")}
        options={[
          { value: "tokyo", label: "Tokyo (ap-northeast-1)", count: 12 },
          { value: "singapore", label: "Singapore (ap-southeast-1)", count: 8 },
          { value: "frankfurt", label: "Frankfurt (eu-central-1)", count: 14 },
          { value: "virginia", label: "Virginia (us-east-1)", count: 22 },
        ]}
      />
    </div>
  );
}

function OtpInputDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const otpId = React.useId();
  const [code, setCode] = React.useState("4829");
  const complete = code.length === 6;
  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="flex items-center justify-between text-sm">
        <ToneLabel htmlFor={otpId}>{t("双重身份验证 (2FA)", "Two-Factor Verification")}</ToneLabel>
        {complete ? <ToneBadge tone="success">{t("已校验", "Verified")}</ToneBadge> : null}
      </div>
      <ToneOtpInput id={otpId} value={code} onChange={setCode} length={6} locale={locale} />
      <div className="flex justify-end text-[length:calc(14px*var(--tone-font-scale,1))]">
        <ToneButton variant="link" size="xs" onClick={() => setCode(complete ? "" : "482916")}>
          {complete ? t("重置", "Reset") : t("填入示例", "Fill sample")}
        </ToneButton>
      </div>
    </div>
  );
}

function TagInputDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const tagId = React.useId();
  const [tags, setTags] = React.useState(["react", "tailwind", "base-ui"]);
  return (
    <div className="w-full max-w-sm space-y-2">
      <ToneLabel htmlFor={tagId}>{t("技术栈标签", "Stack tags")}</ToneLabel>
      <ToneTagInput
        id={tagId}
        value={tags}
        onChange={setTags}
        placeholder={t("输入标签并回车...", "Add tag and press Enter...")}
        locale={locale}
      />
    </div>
  );
}

function CalendarDemo({ locale }: { locale: Locale }) {
  const [date, setDate] = React.useState("2026-12-10");
  return <ToneCalendar value={date} onChange={setDate} showTodayButton locale={locale} />;
}

function DatePickerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const dateId = React.useId();
  const [date, setDate] = React.useState("2026-12-10");
  return (
    <div className="w-full max-w-sm space-y-2">
      <ToneLabel htmlFor={dateId}>{t("版本发布排期", "Release schedule")}</ToneLabel>
      <ToneDatePicker id={dateId} value={date} onChange={setDate} locale={locale} />
    </div>
  );
}

function DateRangePickerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [range, setRange] = React.useState<ToneDateRange>({
    from: "2026-12-01",
    to: "2026-12-14",
  });
  return (
    <div className="w-full max-w-sm space-y-2">
      <ToneLabel>{t("协作统计周期", "Activity window")}</ToneLabel>
      <ToneDateRangePicker value={range} onChange={setRange} locale={locale} />
    </div>
  );
}

function FileDropzoneDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [files, setFiles] = React.useState<ToneUploadFile[]>([
    { id: "1", name: "tokens.json", size: "18 KB", progress: 100 },
    { id: "2", name: "release-notes.md", size: "6.4 KB", progress: 72 },
  ]);
  return (
    <div className="w-full max-w-md">
      <ToneFileDropzone
        locale={locale}
        files={files}
        onRemoveFile={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
        onAddFiles={(names) => {
          const added: ToneUploadFile[] = names.map((fileName, idx) => ({
            id: `${Date.now()}-${idx}`,
            name: fileName,
            size: "12 KB",
            progress: 100,
          }));
          setFiles((prev) => [...prev, ...added]);
        }}
        hint={t("支持 JSON / MD / PNG，单文件 ≤ 10MB", "JSON, MD or PNG up to 10MB")}
      />
    </div>
  );
}

function FormDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [project, setProject] = React.useState("ag");
  const [email, setEmail] = React.useState<string>(ALDER_MEMBERS[0].email);
  const [errors, setErrors] = React.useState<Record<string, string>>({
    project: t("项目名至少需要 3 个字符", "Project name must be at least 3 characters"),
  });
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    setErrors((prev) => {
      const next: Record<string, string> = {};
      if (prev.project) {
        next.project = t("项目名至少需要 3 个字符", "Project name must be at least 3 characters");
      }
      if (prev.email) {
        next.email = t("请输入有效邮箱地址", "Enter a valid email");
      }
      return next;
    });
  }, [t]);

  const handleSubmit = (values: Record<string, unknown>) => {
    const nextErrors: Record<string, string> = {};
    const projVal = (typeof values.project === "string" ? values.project : project).trim();
    const emailVal = (typeof values.email === "string" ? values.email : email).trim();
    if (projVal.length < 3) {
      nextErrors.project = t("项目名至少需要 3 个字符", "At least 3 characters");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      nextErrors.email = t("请输入有效邮箱地址", "Enter a valid email");
    }
    setErrors(nextErrors);
    setSaved(Object.keys(nextErrors).length === 0);
  };

  return (
    <ToneForm errors={errors} onFormSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
      <ToneFieldset legend={t("项目信息", "Project")}>
        <div className="space-y-3">
          <ToneField name="project" label={t("项目名称", "Project name")} required>
            <ToneInput
              locale={locale}
              name="project"
              value={project}
              onChange={(e) => {
                const next = e.target.value;
                setProject(next);
                setSaved(false);
                if (errors.project && next.trim().length >= 3) {
                  setErrors((prev) => {
                    const { project: _removed, ...rest } = prev;
                    return rest;
                  });
                }
              }}
            />
          </ToneField>
          <ToneField name="email" label={t("告警邮箱", "Alert email")} required>
            <ToneInput
              locale={locale}
              name="email"
              value={email}
              onChange={(e) => {
                const next = e.target.value;
                setEmail(next);
                setSaved(false);
                if (errors.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.trim())) {
                  setErrors((prev) => {
                    const { email: _removed, ...rest } = prev;
                    return rest;
                  });
                }
              }}
            />
          </ToneField>
        </div>
      </ToneFieldset>
      <div className="flex items-center justify-between">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
          {saved ? t("✓ 校验通过并已保存", "✓ Validated & saved") : ""}
        </span>
        <ToneButton type="submit" size="sm">
          {t("提交校验", "Submit")}
        </ToneButton>
      </div>
    </ToneForm>
  );
}

function FieldDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [email, setEmail] = React.useState("invalid-email");
  const error =
    email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? t("请输入有效邮箱地址", "Enter a valid email address")
      : undefined;

  return (
    <div className="w-full max-w-sm">
      <ToneField name="work-email" required invalid={Boolean(error)}>
        <ToneFieldLabel>{t("工作邮箱", "Work email")}</ToneFieldLabel>
        <ToneInput locale={locale} value={email} onChange={(e) => setEmail(e.target.value)} />
        <ToneFieldDescription>
          {t("用于接收构建完成与告警邮件", "Used for build alerts and reports")}
        </ToneFieldDescription>
        {error ? <ToneFieldError message={error} /> : null}
      </ToneField>
    </div>
  );
}

function FilterBarDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [rules, setRules] = React.useState<ToneFilterRule[]>([
    { id: "r1", fieldId: "status", operator: "is", value: "open" },
  ]);
  return (
    <div className="w-full">
      <ToneFilterBar
        rules={rules}
        onChange={setRules}
        locale={locale}
        fields={[
          {
            id: "status",
            label: t("状态", "Status"),
            options: [
              { value: "open", label: t("进行中", "Open") },
              { value: "done", label: t("已完成", "Done") },
              { value: "blocked", label: t("阻塞", "Blocked") },
            ],
          },
          {
            id: "priority",
            label: t("优先级", "Priority"),
            options: [
              { value: "p0", label: "P0" },
              { value: "p1", label: "P1" },
              { value: "p2", label: "P2" },
            ],
          },
        ]}
        savedViews={[
          {
            id: "v-open",
            label: t("进行中", "Open"),
            rules: [{ id: "r1", fieldId: "status", operator: "is", value: "open" }],
          },
          {
            id: "v-p0",
            label: "P0",
            rules: [{ id: "r2", fieldId: "priority", operator: "is", value: "p0" }],
          },
        ]}
      />
    </div>
  );
}

function TimePickerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [time, setTime] = React.useState("09:30");
  const [showSeconds, setShowSeconds] = React.useState(false);
  const [use12Hour, setUse12Hour] = React.useState(false);

  const handleSecondsChange = (next: boolean) => {
    setShowSeconds(next);
    setTime((cur) => {
      if (!cur) return cur;
      if (next && cur.length === 5) return `${cur}:00`;
      if (!next && cur.length === 8) return cur.slice(0, 5);
      return cur;
    });
  };

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <ToneLabel>{t("每日备份窗口", "Daily backup window")}</ToneLabel>
        <div className="inline-flex items-center gap-1">
          <ToneToggle
            size="sm"
            variant="outline"
            pressed={use12Hour}
            onPressedChange={setUse12Hour}
            className="h-7 px-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            {use12Hour ? "12h" : "24h"}
          </ToneToggle>
          <ToneToggle
            size="sm"
            variant="outline"
            pressed={showSeconds}
            onPressedChange={handleSecondsChange}
            className="h-7 px-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            {showSeconds ? "HH:mm:ss" : "HH:mm"}
          </ToneToggle>
        </div>
      </div>

      <ToneTimePicker
        value={time}
        onChange={setTime}
        showSeconds={showSeconds}
        use12Hour={use12Hour}
        minuteStep={5}
        presets={["09:00", "13:30", "18:00", "22:00"]}
        showNowButton
        clearable
        locale={locale}
      />
    </div>
  );
}

function DateTimePickerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [dateTime, setDateTime] = React.useState("2026-12-10T14:30");

  return (
    <div className="w-full max-w-sm space-y-2">
      <ToneLabel>{t("定时发布生效时间", "Scheduled publish time")}</ToneLabel>

      <ToneDateTimePicker
        value={dateTime}
        onChange={setDateTime}
        minuteStep={15}
        presets={["09:00", "12:00", "14:30", "18:00"]}
        showNowButton
        clearable
        locale={locale}
      />
    </div>
  );
}

function TreeSelectDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [multiple, setMultiple] = React.useState(false);
  const [singleVal, setSingleVal] = React.useState<string>("primitives");
  const [multiVal, setMultiVal] = React.useState<string[]>(["tokens", "primitives"]);

  const nodes: ToneTreeSelectNode[] = [
    {
      value: "core-system",
      label: t("核心设计体系", "Core Design System"),
      selectable: false,
      children: [
        { value: "tokens", label: t("设计变量", "Design Tokens"), badge: "L0" },
        { value: "primitives", label: t("基础组件", "Primitives"), badge: "L1" },
        { value: "glass", label: t("浮层玻璃材质", "Overlay Glass"), badge: "L1" },
      ],
    },
    {
      value: "slices",
      label: t("扩展模块", "Extension Slices"),
      selectable: false,
      children: [
        { value: "patterns", label: t("SaaS 业务套件", "SaaS Patterns"), badge: "L2" },
        { value: "shells", label: t("应用框架", "App Shells"), badge: "L2" },
        { value: "blocks", label: t("完整页面区块", "Production Blocks"), badge: "L3" },
      ],
    },
  ];

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex items-center justify-between text-sm">
        <ToneLabel>{t("目标所属模块", "Target module")}</ToneLabel>
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          value={multiple ? "multi" : "single"}
          onChange={(next) => setMultiple(next === "multi")}
          ariaLabel={t("选择模式", "Selection mode")}
          options={[
            { value: "single", label: t("单选", "Single") },
            { value: "multi", label: t("多选", "Multi") },
          ]}
        />
      </div>

      {multiple ? (
        <ToneTreeSelect
          nodes={nodes}
          multiple
          value={multiVal}
          onChange={(next) => setMultiVal(Array.isArray(next) ? next : next ? [next] : [])}
          maxTagCount={2}
          defaultExpandAll
          searchable
          clearable
          locale={locale}
        />
      ) : (
        <ToneTreeSelect
          nodes={nodes}
          value={singleVal}
          onChange={(next) => setSingleVal(typeof next === "string" ? next : (next[0] ?? ""))}
          showPath
          defaultExpandAll
          searchable
          clearable
          locale={locale}
        />
      )}
    </div>
  );
}

function CascaderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [path, setPath] = React.useState<string[]>(["ap", "tokyo", "ap-ne-1a"]);
  const [trigger, setTrigger] = React.useState<"click" | "hover">("click");

  const options: ToneCascaderOption[] = [
    {
      value: "ap",
      label: t("亚太地区", "Asia-Pacific"),
      children: [
        {
          value: "tokyo",
          label: t("东京", "Tokyo"),
          children: [
            { value: "ap-ne-1a", label: "ap-northeast-1a" },
            { value: "ap-ne-1c", label: "ap-northeast-1c" },
          ],
        },
        {
          value: "singapore",
          label: t("新加坡", "Singapore"),
          children: [
            { value: "ap-se-1a", label: "ap-southeast-1a" },
            { value: "ap-se-1b", label: "ap-southeast-1b" },
          ],
        },
      ],
    },
    {
      value: "eu",
      label: t("欧洲地区", "Europe"),
      children: [
        {
          value: "frankfurt",
          label: t("法兰克福", "Frankfurt"),
          children: [
            { value: "eu-ce-1a", label: "eu-central-1a" },
            { value: "eu-ce-1b", label: "eu-central-1b" },
          ],
        },
      ],
    },
    {
      value: "us",
      label: t("北美地区", "North America"),
      children: [
        {
          value: "virginia",
          label: t("弗吉尼亚", "N. Virginia"),
          children: [{ value: "us-ea-1a", label: "us-east-1a" }],
        },
      ],
    },
  ];

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex items-center justify-between text-sm">
        <ToneLabel>{t("边缘部署可用区", "Edge availability zone")}</ToneLabel>
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          value={trigger}
          onChange={setTrigger}
          ariaLabel={t("展开方式", "Expand trigger")}
          options={[
            { value: "click", label: "click" },
            { value: "hover", label: "hover" },
          ]}
        />
      </div>

      <ToneCascader
        options={options}
        value={path}
        onChange={(next) => setPath(next)}
        expandTrigger={trigger}
        clearable
        locale={locale}
      />
    </div>
  );
}

function MentionInputDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const defaultMentionText = t(
    "请 @lin 复核 #tokens 变更，输入 @ # 或 / 弹出候选菜单。",
    "Ask @lin to review #tokens changes — type @, #, or / to open suggestions."
  );
  const prevDefaultRef = React.useRef(defaultMentionText);
  const [text, setText] = React.useState(defaultMentionText);

  React.useEffect(() => {
    const prevDefault = prevDefaultRef.current;
    if (prevDefault !== defaultMentionText) {
      setText((prev) => (prev === prevDefault ? defaultMentionText : prev));
      prevDefaultRef.current = defaultMentionText;
    }
  }, [defaultMentionText]);

  const items: ToneMentionItem[] = [
    {
      id: "lin",
      label: "Lin Chen",
      value: "lin",
      trigger: "@",
      group: t("成员", "People"),
      description: t("设计系统负责人", "Design Systems"),
    },
    {
      id: "alex",
      label: "Alex Rivera",
      value: "alex",
      trigger: "@",
      group: t("成员", "People"),
      description: t("前端基础设施", "Frontend Infra"),
    },
    {
      id: "tokens",
      label: "tokens",
      trigger: "#",
      group: t("频道", "Channels"),
      meta: "L0",
    },
    {
      id: "glass",
      label: "overlay-glass",
      trigger: "#",
      group: t("频道", "Channels"),
      meta: "v1.0",
    },
    {
      id: "assign",
      label: "assign",
      trigger: "/",
      group: t("快捷指令", "Commands"),
      description: t("指派审阅人", "Assign a reviewer"),
    },
    {
      id: "ship",
      label: "ship",
      trigger: "/",
      group: t("快捷指令", "Commands"),
      description: t("标记为可发布", "Mark ready to ship"),
    },
  ];

  return (
    <div className="w-full max-w-md space-y-2">
      <div className="flex items-center justify-between text-sm">
        <ToneLabel>{t("评审评论", "Review comment")}</ToneLabel>
        <div className="flex items-center gap-1">
          {(["@", "#", "/"] as const).map((trigger) => (
            <ToneKbd key={trigger}>{trigger}</ToneKbd>
          ))}
        </div>
      </div>

      <ToneMentionInput
        value={text}
        onChange={setText}
        items={items}
        triggers={["@", "#", "/"]}
        rows={3}
        locale={locale}
        placeholder={t(
          "输入 @ 提及成员、# 关联标签或 / 执行命令...",
          "Type @ to mention, # to tag, / for commands..."
        )}
      />
    </div>
  );
}

function ColorPickerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [color, setColor] = React.useState("oklch(0.606 0.214 256.4)");
  const [format, setFormat] = React.useState<ToneColorFormat>("oklch");

  return (
    <div className="w-full max-w-sm space-y-2">
      <ToneLabel>{t("品牌强调色变量", "Brand accent token")}</ToneLabel>

      <ToneColorPicker
        value={color}
        onChange={setColor}
        format={format}
        onFormatChange={setFormat}
        showAlpha
        showCopy
        locale={locale}
      />
    </div>
  );
}

function InputThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const composingRef = React.useRef(false);
  const [query, setQuery] = React.useState("");
  return (
    <div className="w-full max-w-[208px]">
      <ToneInput
        locale={locale}
        size="sm"
        value={query}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onCompositionEnd={() => {
          composingRef.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (composingRef.current || isImeComposing(e))) {
            e.preventDefault();
          }
        }}
        onChange={(e) => setQuery(e.target.value)}
        leadingIcon={<Search className="h-3.5 w-3.5" />}
        trailing={
          query ? undefined : (
            <ToneKbd variant="plain" className="pointer-events-none pe-1">
              ⌘K
            </ToneKbd>
          )
        }
        clearable
        onClear={() => setQuery("")}
        placeholder={t("搜索...", "Search...")}
        aria-label={t("搜索文档", "Search docs")}
      />
    </div>
  );
}

function InputGroupThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const composingRef = React.useRef(false);
  const [slug, setSlug] = React.useState("docs");
  return (
    <div className="w-full max-w-[228px]">
      <ToneInputGroup size="sm">
        <ToneInputGroupAddon align="inline-start">
          <ToneInputGroupText>https://</ToneInputGroupText>
        </ToneInputGroupAddon>
        <ToneInput
          locale={locale}
          value={slug}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (composingRef.current || isImeComposing(e))) {
              e.preventDefault();
            }
          }}
          onChange={(e) => setSlug(e.target.value)}
          aria-label={t("子域名", "Subdomain")}
        />
        <ToneInputGroupAddon align="inline-end">
          <ToneInputGroupText>.app</ToneInputGroupText>
        </ToneInputGroupAddon>
      </ToneInputGroup>
    </div>
  );
}

function TextareaThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const composingRef = React.useRef(false);
  const initialText = t("周四发布窗口已锁定。", "Release window locked.");
  const prevInitialRef = React.useRef(initialText);
  const [note, setNote] = React.useState(initialText);
  React.useEffect(() => {
    if (prevInitialRef.current !== initialText) {
      setNote((prev) => (prev === prevInitialRef.current ? initialText : prev));
      prevInitialRef.current = initialText;
    }
  }, [initialText]);
  return (
    <div className="w-full max-w-[224px] [&>div>div:last-child]:justify-end">
      <ToneTextarea
        size="sm"
        rows={2}
        maxLength={80}
        showCount
        value={note}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onCompositionEnd={() => {
          composingRef.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (composingRef.current || isImeComposing(e))) {
            e.preventDefault();
          }
        }}
        onChange={(e) => setNote(e.target.value)}
        placeholder={t("输入备注...", "Write a note...")}
        aria-label={t("发布备注", "Release note")}
        className="min-h-[54px]"
      />
    </div>
  );
}

function CheckboxGroupThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [values, setValues] = React.useState<string[]>(["sync"]);
  return (
    <div className="w-full max-w-[196px]">
      <ToneCheckboxGroup
        value={values}
        onValueChange={setValues}
        variant="cards"
        locale={locale}
        ariaLabel={t("通知频道", "Channels")}
        options={[
          { value: "sync", label: t("文档同步", "Doc sync") },
          { value: "alerts", label: t("提及提醒", "Mentions") },
        ]}
      />
    </div>
  );
}

function RadioGroupThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [mode, setMode] = React.useState<"light" | "dark">("light");
  return (
    <div className="w-full max-w-[196px]">
      <ToneRadioGroup
        value={mode}
        onValueChange={setMode}
        variant="cards"
        locale={locale}
        ariaLabel={t("外观模式", "Appearance")}
        options={[
          { value: "light", label: t("浅色", "Light") },
          { value: "dark", label: t("深色", "Dark") },
        ]}
      />
    </div>
  );
}

function SwitchThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [sync, setSync] = React.useState(true);
  const [mute, setMute] = React.useState(false);
  return (
    <div className="flex flex-col gap-2.5">
      <ToneSwitch
        locale={locale}
        checked={sync}
        onCheckedChange={setSync}
        label={t("自动同步", "Auto-sync")}
      />
      <ToneSwitch
        locale={locale}
        checked={mute}
        onCheckedChange={setMute}
        label={t("静默提醒", "Quiet mode")}
      />
    </div>
  );
}

function SliderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [val, setVal] = React.useState(64);
  return (
    <div data-tone-interactive="" className="w-40">
      <ToneSlider
        value={val}
        onValueChange={setVal}
        min={0}
        max={100}
        label={t("磨砂", "Frost")}
        showValue
        formatValue={(v) => `${v}%`}
      />
    </div>
  );
}

function ArcSliderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [level, setLevel] = React.useState(72);
  return (
    <div data-tone-interactive="" className="flex flex-col items-center">
      <div className="tone-telemetry-num text-2xl text-[var(--tone-ink)]">
        <ToneRollingNumber locale={locale} value={level} decimals={0} suffix="%" stagger={false} />
      </div>
      <ToneArcSlider
        locale={locale}
        value={level}
        onValueChange={setLevel}
        width={148}
        ticks={13}
        aria-label={t("调光", "Dimmer")}
      />
    </div>
  );
}

function PresetTileThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [preset, setPreset] = React.useState<"morning" | "focus">("morning");
  return (
    <div className="w-40">
      <TonePresetTileGroup
        value={preset}
        onValueChange={setPreset}
        columns={2}
        tone="warm"
        locale={locale}
        ariaLabel={t("场景预设", "Scene preset")}
        options={[
          {
            value: "morning",
            label: t("晨光", "Morning"),
            icon: <Sunrise className="h-3.5 w-3.5" />,
          },
          {
            value: "focus",
            label: t("专注", "Focus"),
            icon: <Sun className="h-3.5 w-3.5" />,
          },
        ]}
      />
    </div>
  );
}

function SelectThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [format, setFormat] = React.useState("md");
  return (
    <div className="w-full max-w-[184px]">
      <ToneSelect
        locale={locale}
        size="sm"
        value={format}
        onValueChange={setFormat}
        ariaLabel={t("导出格式", "Export format")}
        options={[
          { value: "md", label: "Markdown" },
          { value: "html", label: "HTML" },
          { value: "pdf", label: "PDF" },
        ]}
      />
    </div>
  );
}

function ComboboxThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [region, setRegion] = React.useState<string | string[]>("tokyo");
  return (
    <div className="w-full max-w-[200px]">
      <ToneCombobox
        locale={locale}
        size="sm"
        value={region}
        onChange={setRegion}
        placeholder={t("选择区域", "Region")}
        searchPlaceholder={t("搜索...", "Filter...")}
        options={[
          { value: "tokyo", label: t("东京", "Tokyo"), count: 12 },
          { value: "singapore", label: t("新加坡", "Singapore"), count: 8 },
          { value: "frankfurt", label: t("法兰克福", "Frankfurt"), count: 14 },
        ]}
      />
    </div>
  );
}

function OtpInputThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [code, setCode] = React.useState("482");
  return (
    <div className="flex flex-col items-center gap-1.5">
      <ToneOtpInput
        locale={locale}
        length={4}
        value={code}
        onChange={setCode}
        ariaLabel={t("验证码", "Verification code")}
      />
    </div>
  );
}

function TagInputThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [tags, setTags] = React.useState(["docs", "v2"]);
  return (
    <div className="w-full max-w-[224px]">
      <ToneTagInput
        locale={locale}
        size="sm"
        value={tags}
        onChange={setTags}
        maxTags={4}
        placeholder={t("添加标签...", "Add tag...")}
        aria-label={t("文档标签", "Document tags")}
      />
    </div>
  );
}

function formatMiniIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function CalendarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [startOffset, setStartOffset] = React.useState(0);
  const [selectedIso, setSelectedIso] = React.useState("2026-12-10");
  const days = React.useMemo(() => {
    const base = new Date(2026, 11, 6 + startOffset);
    return Array.from({ length: 14 }, (_, idx) => {
      const next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + idx);
      return { iso: formatMiniIso(next), day: next.getDate() };
    });
  }, [startOffset]);
  const monthLabel = days[0]?.iso.slice(0, 7).replace("-", " · ") ?? "2026 · 12";
  const weekdays =
    locale === "zh"
      ? ["日", "一", "二", "三", "四", "五", "六"]
      : ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="w-full max-w-[216px] rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
      <div className="mb-1 flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={() => setStartOffset((prev) => prev - 7)}
          aria-label={t("上一周", "Previous week")}
          className="tone-focus flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
        <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={() => setStartOffset((prev) => prev + 7)}
          aria-label={t("下一周", "Next week")}
          className="tone-focus flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)]">
        {weekdays.map((wd, idx) => (
          <span key={idx}>{wd}</span>
        ))}
      </div>
      <div className="mt-0.5 grid grid-cols-7 gap-0.5">
        {days.map(({ iso, day }) => {
          const active = iso === selectedIso;
          return (
            <button
              key={iso}
              type="button"
              onClick={() => setSelectedIso(iso)}
              aria-pressed={active}
              aria-label={iso}
              className={
                active
                  ? "tone-focus tone-tabular flex h-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-solid)] font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink-on-accent)]"
                  : "tone-focus tone-tabular flex h-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
              }
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DatePickerThumb({ locale }: { locale: Locale }) {
  const [date, setDate] = React.useState("2026-12-10");
  return (
    <div className="w-full max-w-[196px]">
      <ToneDatePicker locale={locale} size="sm" value={date} onChange={setDate} />
    </div>
  );
}

function DateRangePickerThumb({ locale }: { locale: Locale }) {
  const [range, setRange] = React.useState<ToneDateRange>({
    from: "2026-12-01",
    to: "2026-12-14",
  });
  return (
    <div className="w-full max-w-[236px]">
      <ToneDateRangePicker
        locale={locale}
        value={range}
        onChange={setRange}
        referenceDate="2026-12-10"
        className="w-full"
      />
    </div>
  );
}

function FileDropzoneThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [files, setFiles] = React.useState<string[]>(["tokens.json"]);

  const addNames = (names: string[]) => {
    setFiles((prev) => {
      const next = [...prev];
      for (const name of names) {
        if (!next.includes(name) && next.length < 2) next.push(name);
      }
      return next;
    });
  };

  return (
    <div data-tone-interactive="" className="w-full max-w-[224px] space-y-1.5">
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          const picked = Array.from(e.target.files ?? []).map((f) => f.name);
          if (picked.length > 0) addNames(picked);
          e.target.value = "";
        }}
      />
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const dropped = Array.from(e.dataTransfer.files).map((f) => f.name);
          if (dropped.length > 0) addNames(dropped);
        }}
        className={
          dragging
            ? "tone-focus flex cursor-pointer items-center justify-center gap-2 rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] px-3 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]"
            : "tone-focus flex cursor-pointer items-center justify-center gap-2 rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-3 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-accent)]"
        }
      >
        <Upload className="h-3.5 w-3.5 shrink-0 text-[var(--tone-accent)]" />
        <span className="truncate">{t("拖入或点击上传", "Drop or pick file")}</span>
      </div>
      <div className="flex min-h-[26px] flex-wrap items-center gap-1">
        {files.map((name) => (
          <span
            key={name}
            className="inline-flex max-w-full items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
          >
            <span className="truncate">{name}</span>
            <button
              type="button"
              onClick={() => setFiles((prev) => prev.filter((item) => item !== name))}
              aria-label={t(`移除 ${name}`, `Remove ${name}`)}
              className="tone-focus cursor-pointer text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        {files.length === 0 ? (
          <button
            type="button"
            onClick={() => addNames(["tokens.json"])}
            className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <Plus className="h-3 w-3" />
            <span>{t("添加示例", "Add sample")}</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}

function FormThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const composingRef = React.useRef(false);
  const [slug, setSlug] = React.useState("tn");
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(t("至少 3 个字符", "At least 3 chars"));
  React.useEffect(() => {
    setError((prev) => (prev ? t("至少 3 个字符", "At least 3 chars") : null));
  }, [t]);

  const handleSubmit = (values: Record<string, unknown>) => {
    const val = (typeof values.slug === "string" ? values.slug : slug).trim();
    if (val.length < 3) {
      setError(t("至少 3 个字符", "At least 3 chars"));
      setSaved(false);
      return;
    }
    setError(null);
    setSaved(true);
  };

  return (
    <ToneForm
      errors={error ? { slug: error } : undefined}
      onFormSubmit={handleSubmit}
      className="w-full max-w-[216px] space-y-1.5 text-start"
    >
      <ToneField name="slug" label={t("项目标识", "Project slug")} required>
        <ToneInput
          locale={locale}
          size="sm"
          name="slug"
          value={slug}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (composingRef.current || isImeComposing(e))) {
              e.preventDefault();
            }
          }}
          onChange={(e) => {
            const next = e.target.value;
            setSlug(next);
            setSaved(false);
            if (next.trim().length >= 3) setError(null);
          }}
        />
      </ToneField>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
          {saved ? t("✓ 已保存", "✓ Saved") : ""}
        </span>
        <ToneButton type="submit" size="xs">
          {t("提交", "Submit")}
        </ToneButton>
      </div>
    </ToneForm>
  );
}

function FieldThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const composingRef = React.useRef(false);
  const [email, setEmail] = React.useState("bad-mail");
  const invalid = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const errorMsg = invalid ? t("邮箱格式无效", "Invalid email") : undefined;
  return (
    <div className="w-full max-w-[212px] text-start">
      <ToneField name="thumb-email" required invalid={invalid}>
        <ToneFieldLabel>{t("工作邮箱", "Work email")}</ToneFieldLabel>
        <ToneInput
          locale={locale}
          size="sm"
          value={email}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (composingRef.current || isImeComposing(e))) {
              e.preventDefault();
            }
          }}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errorMsg ? (
          <ToneFieldError message={errorMsg} />
        ) : (
          <ToneFieldDescription>
            {email ? t("✓ 格式有效", "✓ Valid format") : t("请输入邮箱", "Enter an email")}
          </ToneFieldDescription>
        )}
      </ToneField>
    </div>
  );
}

function FieldGroupThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [org, setOrg] = React.useState("Tone");
  const [prefix, setPrefix] = React.useState("docs");
  return (
    <div className="w-full max-w-[228px] text-start">
      <ToneFieldGroup
        columns={2}
        className="space-y-0 [&>div:last-child]:grid-cols-2 [&>div:last-child]:gap-2"
      >
        <ToneField label={t("组织", "Org")}>
          <ToneInput
            locale={locale}
            size="sm"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
          />
        </ToneField>
        <ToneField label={t("前缀", "Slug")}>
          <ToneInput
            locale={locale}
            size="sm"
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
          />
        </ToneField>
      </ToneFieldGroup>
    </div>
  );
}

function TimePickerThumb({ locale }: { locale: Locale }) {
  const [time, setTime] = React.useState("09:30");
  return (
    <div className="w-full max-w-[180px]">
      <ToneTimePicker
        locale={locale}
        size="sm"
        value={time}
        onChange={setTime}
        minuteStep={15}
        presets={["09:00", "14:30", "18:00"]}
      />
    </div>
  );
}

function DateTimePickerThumb({ locale }: { locale: Locale }) {
  const [dateTime, setDateTime] = React.useState("2026-12-10T14:30");
  return (
    <div className="w-full max-w-[216px]">
      <ToneDateTimePicker
        locale={locale}
        size="sm"
        value={dateTime}
        onChange={setDateTime}
        minuteStep={15}
      />
    </div>
  );
}

function TreeSelectThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [val, setVal] = React.useState<string>("routes");
  const nodes: ToneTreeSelectNode[] = [
    {
      value: "workspace",
      label: t("工作区", "Workspace"),
      selectable: false,
      children: [
        { value: "routes", label: t("API 路由", "API Routes"), badge: "v2" },
        { value: "webhooks", label: t("事件回调", "Webhooks") },
      ],
    },
  ];
  return (
    <div className="w-full max-w-[208px]">
      <ToneTreeSelect
        locale={locale}
        size="sm"
        nodes={nodes}
        value={val}
        onChange={(next) => setVal(typeof next === "string" ? next : (next[0] ?? ""))}
        defaultExpandAll
        clearable={false}
      />
    </div>
  );
}

function CascaderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [path, setPath] = React.useState<string[]>(["ap", "tokyo"]);
  const options: ToneCascaderOption[] = [
    {
      value: "ap",
      label: t("亚太", "APAC"),
      children: [
        { value: "tokyo", label: t("东京", "Tokyo") },
        { value: "sg", label: t("新加坡", "Singapore") },
      ],
    },
    {
      value: "eu",
      label: t("欧洲", "EU"),
      children: [{ value: "fra", label: t("法兰克福", "Frankfurt") }],
    },
  ];
  return (
    <div className="w-full max-w-[208px]">
      <ToneCascader
        locale={locale}
        size="sm"
        options={options}
        value={path}
        onChange={setPath}
        clearable={false}
      />
    </div>
  );
}

function MentionInputThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const initialText = t("请 @lin 复核", "Ask @lin");
  const prevInitialRef = React.useRef(initialText);
  const [text, setText] = React.useState(initialText);
  React.useEffect(() => {
    if (prevInitialRef.current !== initialText) {
      setText((prev) => (prev === prevInitialRef.current ? initialText : prev));
      prevInitialRef.current = initialText;
    }
  }, [initialText]);

  const items: ToneMentionItem[] = [
    { id: "lin", label: "Lin Qi", value: "lin", trigger: "@", description: t("前端", "Frontend") },
    { id: "yan", label: "Chen Yan", value: "yan", trigger: "@", description: t("主笔", "Writer") },
    { id: "tokens", label: "tokens", trigger: "#", meta: "v2" },
  ];

  return (
    <div className="w-full max-w-[216px]">
      <ToneMentionInput
        locale={locale}
        size="sm"
        multiline={false}
        triggers={["@", "#"]}
        value={text}
        onChange={setText}
        items={items}
        placeholder={t("输入 @ 或 #", "Type @ or #")}
        aria-label={t("提及输入", "Mention input")}
      />
    </div>
  );
}

function ColorPickerThumb({ locale }: { locale: Locale }) {
  const [color, setColor] = React.useState("oklch(0.606 0.214 256.4)");
  return (
    <div className="w-full max-w-[204px]">
      <ToneColorPicker
        locale={locale}
        size="sm"
        value={color}
        onChange={setColor}
        defaultFormat="oklch"
        showAlpha
        showCopy
      />
    </div>
  );
}

function RichTextEditorThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const composingRef = React.useRef(false);
  const initialText = t("发布窗口已锁定", "Release window locked");
  const prevInitialRef = React.useRef(initialText);
  const [text, setText] = React.useState(initialText);
  const [bold, setBold] = React.useState(true);
  const [italic, setItalic] = React.useState(false);
  const [mono, setMono] = React.useState(false);
  React.useEffect(() => {
    if (prevInitialRef.current !== initialText) {
      setText((prev) => (prev === prevInitialRef.current ? initialText : prev));
      prevInitialRef.current = initialText;
    }
  }, [initialText]);

  return (
    <div
      data-tone-interactive=""
      className="w-full max-w-[216px] overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start"
    >
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-1.5 py-1">
        <div className="flex items-center gap-0.5">
          <ToneToggle
            size="icon-sm"
            pressed={bold}
            onPressedChange={setBold}
            ariaLabel={t("加粗", "Bold")}
            className="h-6 w-6"
          >
            <Bold className="h-3 w-3" />
          </ToneToggle>
          <ToneToggle
            size="icon-sm"
            pressed={italic}
            onPressedChange={setItalic}
            ariaLabel={t("斜体", "Italic")}
            className="h-6 w-6"
          >
            <Italic className="h-3 w-3" />
          </ToneToggle>
          <ToneToggle
            size="icon-sm"
            pressed={mono}
            onPressedChange={setMono}
            ariaLabel={t("代码", "Code")}
            className="h-6 w-6"
          >
            <Code2 className="h-3 w-3" />
          </ToneToggle>
        </div>
        <span className="tone-tabular pe-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {text.length}
        </span>
      </div>
      <div className="px-2 py-1.5">
        <input
          type="text"
          value={text}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (composingRef.current || isImeComposing(e))) {
              e.preventDefault();
            }
          }}
          onChange={(e) => setText(e.target.value)}
          aria-label={t("富文本预览", "Rich text preview")}
          className={[
            "tone-input-focus w-full rounded-[var(--tone-radius-sm)] bg-transparent px-1 py-0.5 text-[16px] text-[var(--tone-ink)] outline-none sm:text-[length:calc(13px*var(--tone-font-scale,1))]",
            bold ? "font-semibold" : "font-normal",
            italic ? "italic" : "",
            mono ? "font-mono" : "",
          ].join(" ")}
        />
      </div>
    </div>
  );
}

function TransferThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  const [targetIds, setTargetIds] = React.useState<string[]>(["b"]);
  const items = [
    { id: "a", label: t("核心", "Core") },
    { id: "b", label: t("玻璃", "Glass") },
  ];
  const sourceItems = items.filter((item) => !targetIds.includes(item.id));
  const targetItems = items.filter((item) => targetIds.includes(item.id));

  const moveToTarget = () => {
    const first = sourceItems[0];
    if (!first) return;
    setTargetIds((prev) => [...prev, first.id]);
  };
  const moveToSource = () => {
    const first = targetItems[0];
    if (!first) return;
    setTargetIds((prev) => prev.filter((id) => id !== first.id));
  };

  const renderCol = (title: string, colItems: typeof items, side: "source" | "target") => (
    <div className="flex min-w-0 flex-1 flex-col bg-[var(--tone-bg-surface)]">
      <div className="flex items-center justify-between gap-1 border-b border-[var(--tone-border-subtle)] px-2 py-1.5">
        <span className="text-[length:calc(12px*var(--tone-font-scale,1))] font-medium whitespace-nowrap text-[var(--tone-ink)]">
          {title}
        </span>
        <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {colItems.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-0.5 p-1.5">
        {colItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() =>
              side === "source"
                ? setTargetIds((prev) => [...prev, item.id])
                : setTargetIds((prev) => prev.filter((id) => id !== item.id))
            }
            className="tone-focus flex w-full cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1.5 py-1 text-start text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <span
              aria-hidden="true"
              className="size-3.5 shrink-0 rounded-[min(var(--tone-radius-sm),4px)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)]"
            />
            <span className="truncate whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div
      data-tone-interactive=""
      className="flex min-h-[104px] w-full max-w-[248px] items-stretch overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start"
    >
      {renderCol(t("可选", "Pool"), sourceItems, "source")}
      <div className="flex w-8 shrink-0 flex-col items-center justify-center gap-1 border-x border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]">
        <button
          type="button"
          disabled={sourceItems.length === 0}
          onClick={moveToTarget}
          aria-label={t("已选", "Used")}
          className="tone-focus inline-flex size-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-[var(--tone-opacity-disabled,0.45)]"
        >
          <ChevronRight className="size-3 rtl:rotate-180" />
        </button>
        <button
          type="button"
          disabled={targetItems.length === 0}
          onClick={moveToSource}
          aria-label={t("可选", "Pool")}
          className="tone-focus inline-flex size-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-[var(--tone-opacity-disabled,0.45)]"
        >
          <ChevronLeft className="size-3 rtl:rotate-180" />
        </button>
      </div>
      {renderCol(t("已选", "Used"), targetItems, "target")}
    </div>
  );
}

export const FORM_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "input",
    name: "Input",
    nameZh: "输入框",
    exportName: "ToneInput",
    category: "form",
    registryItem: "input",
    keywords: ["text", "field", "search", "password", "输入框", "文本"],
    code: `import { ToneInput } from "@/components/ui/input";
import { Search } from "lucide-react";

export function Example() {
  return (
    <ToneInput
      leadingIcon={<Search className="h-3.5 w-3.5" />}
      clearable
      placeholder="Search..."
    />
  );
}`,
    props: [
      {
        name: "leadingIcon",
        type: "React.ReactNode",
        descriptionZh: "前置图标。",
        descriptionEn: "Leading icon slot.",
      },
      {
        name: "clearable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示一键清空按钮。",
        descriptionEn: "Show clear button when non-empty.",
      },
      {
        name: "surface",
        type: '"default" | "ghost"',
        defaultValue: '"default"',
        descriptionZh: "输入表面模式（默认微凹槽 .tone-field-surface 或无边框 ghost）。",
        descriptionEn: "Field surface mode (default recessed surface or borderless ghost).",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "统一表单高度阶梯。",
        descriptionEn: "Unified form control size scale.",
      },
      {
        name: "togglePassword",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "密码显示切换按钮。",
        descriptionEn: "Toggle password visibility.",
      },
    ],
    renderDemo: (locale) => <InputDemo locale={locale} />,
    renderThumbnail: (locale) => <InputThumb locale={locale} />,
  },
  {
    slug: "input-group",
    name: "Input Group",
    nameZh: "组合输入框",
    exportName: "ToneInputGroup",
    category: "form",
    registryItem: "input-group",
    keywords: ["addon", "prefix", "suffix", "url", "currency", "组合输入", "前后缀"],
    code: `import { ToneInput } from "@/components/ui/input";
import { ToneInputGroup, ToneInputGroupAddon, ToneInputGroupText } from "@/components/ui/input-group";

export function Example() {
  return (
    <ToneInputGroup>
      <ToneInputGroupAddon align="inline-start">
        <ToneInputGroupText>https://</ToneInputGroupText>
      </ToneInputGroupAddon>
      <ToneInput defaultValue="handbook" />
      <ToneInputGroupAddon align="inline-end">
        <ToneInputGroupText>.tonenote.app</ToneInputGroupText>
      </ToneInputGroupAddon>
    </ToneInputGroup>
  );
}`,
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "输入组尺寸。",
        descriptionEn: "Group size scale.",
      },
      {
        name: "invalid",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "错误态高亮边框。",
        descriptionEn: "Highlight invalid state.",
      },
    ],
    renderDemo: (locale) => <InputGroupDemo locale={locale} />,
    renderThumbnail: (locale) => <InputGroupThumb locale={locale} />,
  },
  {
    slug: "textarea",
    name: "Textarea",
    nameZh: "多行文本框",
    exportName: "ToneTextarea",
    category: "form",
    registryItem: "textarea",
    keywords: ["multiline", "editor", "comment", "notes", "多行输入", "文本域"],
    code: `import { ToneTextarea } from "@/components/ui/textarea";

export function Example() {
  return <ToneTextarea rows={3} maxLength={160} showCount placeholder="Write a note..." />;
}`,
    props: [
      {
        name: "showCount",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示字符计数。",
        descriptionEn: "Show character counter.",
      },
      {
        name: "surface",
        type: '"default" | "ghost"',
        defaultValue: '"default"',
        descriptionZh: "文本域表面模式（默认微凹槽或无边框 ghost）。",
        descriptionEn: "Textarea surface mode (default recessed surface or borderless ghost).",
      },
      {
        name: "error",
        type: "string | boolean",
        descriptionZh: "错误状态。",
        descriptionEn: "Error state highlight.",
      },
    ],
    renderDemo: (locale) => <TextareaDemo locale={locale} />,
    renderThumbnail: (locale) => <TextareaThumb locale={locale} />,
  },
  {
    slug: "number-field",
    name: "Number Field",
    nameZh: "数字步进框",
    exportName: "ToneNumberField",
    category: "form",
    registryItem: "number-field",
    keywords: ["numeric", "stepper", "counter", "quantity", "scrub", "数字输入", "步进器"],
    code: `import { ToneNumberField } from "@/components/ui/number-field";

export function Example() {
  return (
    <ToneNumberField
      defaultValue={16}
      min={1}
      max={128}
      scrub
      label="Workers (drag label)"
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "number | null",
        descriptionZh: "受控数值。",
        descriptionEn: "Controlled numeric value.",
      },
      {
        name: "scrub",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "按住标签水平拖拽连续调数。",
        descriptionEn: "Enable horizontal label drag scrubbing.",
      },
      {
        name: "layout",
        type: '"split" | "stacked"',
        defaultValue: '"split"',
        descriptionZh: "步进按钮排布（左右分离或右侧上下堆叠）。",
        descriptionEn: "Stepper button layout (split sides or stacked right chevrons).",
      },
      { name: "min", type: "number", descriptionZh: "最小值。", descriptionEn: "Minimum value." },
    ],
    renderDemo: (locale) => <NumberFieldDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="w-36">
        <ToneNumberField
          locale={locale}
          defaultValue={16}
          size="sm"
          aria-label={resolveLocaleCopy(locale, "components-form", "活跃文档", "Active docs")}
        />
      </div>
    ),
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    nameZh: "复选框",
    exportName: "ToneCheckbox",
    category: "form",
    registryItem: "checkbox",
    keywords: ["check", "boolean", "selection", "复选框", "勾选"],
    code: `import { ToneCheckbox } from "@/components/ui/checkbox";

export function Example() {
  return <ToneCheckbox defaultChecked label="Receive updates" />;
}`,
    props: [
      {
        name: "checked",
        type: "boolean",
        descriptionZh: "受控选中态。",
        descriptionEn: "Controlled checked state.",
      },
      {
        name: "label",
        type: "React.ReactNode",
        descriptionZh: "选项文案。",
        descriptionEn: "Option label.",
      },
    ],
    renderDemo: (locale) => <CheckboxDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex flex-col gap-2.5 text-start">
        <ToneCheckbox
          defaultChecked
          label={resolveLocaleCopy(locale, "components-form", "已启用", "Enabled")}
        />
        <ToneCheckbox label={resolveLocaleCopy(locale, "components-form", "静默模式", "Quiet")} />
      </div>
    ),
  },
  {
    slug: "checkbox-group",
    name: "Checkbox Group",
    nameZh: "复选框组",
    exportName: "ToneCheckboxGroup",
    category: "form",
    registryItem: "checkbox-group",
    keywords: ["multi", "options", "cards", "复选组", "多选"],
    code: `import { ToneCheckboxGroup } from "@/components/ui/checkbox-group";

export function Example() {
  return (
    <ToneCheckboxGroup
      defaultValue={["tokens"]}
      variant="cards"
      options={[
        { value: "tokens", label: "CSS Tokens" },
        { value: "cli", label: "Markdown Sync" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "ReadonlyArray<ToneCheckboxGroupOption>",
        descriptionZh: "复选项列表。",
        descriptionEn: "Selectable checkbox options.",
      },
      {
        name: "variant",
        type: '"list" | "cards"',
        defaultValue: '"list"',
        descriptionZh: "列表或卡片外观。",
        descriptionEn: "List or card appearance.",
      },
    ],
    renderDemo: (locale) => <CheckboxGroupDemo locale={locale} />,
    renderThumbnail: (locale) => <CheckboxGroupThumb locale={locale} />,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    nameZh: "单选组",
    exportName: "ToneRadioGroup",
    category: "form",
    registryItem: "radio-group",
    keywords: ["radio", "choice", "option", "单选", "单选框"],
    code: `import { ToneRadioGroup } from "@/components/ui/radio-group";

export function Example() {
  return (
    <ToneRadioGroup
      defaultValue="light"
      variant="cards"
      options={[
        { value: "light", label: "Light" },
        { value: "dark", label: "Dark" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "ReadonlyArray<ToneRadioOption>",
        descriptionZh: "选项配置列表。",
        descriptionEn: "Radio options array.",
      },
      {
        name: "variant",
        type: '"list" | "cards"',
        defaultValue: '"list"',
        descriptionZh: "列表或卡片样式。",
        descriptionEn: "List or cards layout.",
      },
    ],
    renderDemo: (locale) => <RadioGroupDemo locale={locale} />,
    renderThumbnail: (locale) => <RadioGroupThumb locale={locale} />,
  },
  {
    slug: "switch",
    name: "Switch",
    nameZh: "开关",
    exportName: "ToneSwitch",
    category: "form",
    registryItem: "switch",
    keywords: ["toggle", "boolean", "on", "off", "droplet", "开关"],
    code: `import { ToneSwitch } from "@/components/ui/switch";

export function Example() {
  return <ToneSwitch defaultChecked label="Notifications" />;
}`,
    props: [
      {
        name: "checked",
        type: "boolean",
        descriptionZh: "受控开关状态。",
        descriptionEn: "Controlled switch state.",
      },
      {
        name: "label",
        type: "React.ReactNode",
        descriptionZh: "标签文案。",
        descriptionEn: "Label text.",
      },
    ],
    renderDemo: (locale) => <SwitchDemo locale={locale} />,
    renderThumbnail: (locale) => <SwitchThumb locale={locale} />,
  },
  {
    slug: "slider",
    name: "Slider",
    nameZh: "滑块",
    exportName: "ToneSlider",
    category: "form",
    registryItem: "slider",
    keywords: ["range", "input", "scrubber", "droplet", "滑块", "滑动条"],
    code: `import { ToneSlider } from "@/components/ui/slider";

export function Example() {
  return <ToneSlider defaultValue={48} min={0} max={100} label="Value" showValue />;
}`,
    props: [
      {
        name: "value",
        type: "number",
        descriptionZh: "当前数值。",
        descriptionEn: "Current value.",
      },
      {
        name: "showValue",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "显示数值读数。",
        descriptionEn: "Show value readout.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "滑块方向，支持垂直控制条。",
        descriptionEn: "Slider axis orientation.",
      },
      {
        name: "trackGradient",
        type: '"none" | "kelvin" | "daylight" | string',
        defaultValue: '"none"',
        descriptionZh: "连续光谱轨道渐变（色温/日照）。",
        descriptionEn: "Physical spectrum track gradient.",
      },
    ],
    renderDemo: (locale) => <SliderDemo locale={locale} />,
    renderThumbnail: (locale) => <SliderThumb locale={locale} />,
  },
  {
    slug: "arc-slider",
    name: "Arc Slider",
    nameZh: "弧形滑块",
    exportName: "ToneArcSlider",
    category: "form",
    registryItem: "arc-slider",
    keywords: ["dial", "dimmer", "arc", "curve", "spatial", "弧形滑块", "调光"],
    code: `import { ToneArcSlider } from "@/components/ui/arc-slider";

export function Example() {
  return <ToneArcSlider defaultValue={72} min={0} max={100} ticks={21} />;
}`,
    props: [
      {
        name: "value",
        type: "number",
        descriptionZh: "当前数值。",
        descriptionEn: "Controlled numeric value.",
      },
      {
        name: "arc",
        type: '"bottom" | "top"',
        defaultValue: '"bottom"',
        descriptionZh: "下弧线或上拱形刻度朝向。",
        descriptionEn: "Bottom smile curve or top arch orientation.",
      },
      {
        name: "tone",
        type: '"primary" | "accent" | "warm"',
        defaultValue: '"primary"',
        descriptionZh: "激活弧段色调（默认克制单色 primary，可选功能蓝或暖光）。",
        descriptionEn: "Active arc stroke tone (monochrome primary by default).",
      },
      {
        name: "ticks",
        type: "number",
        defaultValue: "21",
        descriptionZh: "外圈径向精密刻度数量。",
        descriptionEn: "Outer radial tick count.",
      },
    ],
    renderDemo: (locale) => <ArcSliderDemo locale={locale} />,
    renderThumbnail: (locale) => <ArcSliderThumb locale={locale} />,
  },
  {
    slug: "preset-tile",
    name: "Preset Tile",
    nameZh: "预设卡片",
    exportName: "TonePresetTile",
    category: "form",
    registryItem: "preset-tile",
    keywords: ["scene", "preset", "tile", "grid", "mode", "场景", "磁贴"],
    code: `import * as React from "react";
import { TonePresetTileGroup } from "@/components/ui/preset-tile";
import { Sun, Sunrise } from "lucide-react";

export function Example() {
  const [preset, setPreset] = React.useState<"morning" | "focus">("morning");
  return (
    <TonePresetTileGroup
      value={preset}
      onValueChange={setPreset}
      options={[
        { value: "morning", label: "Morning", icon: <Sunrise className="h-4 w-4" /> },
        { value: "focus", label: "Focus", icon: <Sun className="h-4 w-4" /> },
      ]}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "ReadonlyArray<TonePresetTileOption<T>>",
        descriptionZh: "预设卡片选项列表（含图标与标签）。",
        descriptionEn: "Preset tile options with icon and label.",
      },
      {
        name: "columns",
        type: "2 | 3 | 4",
        defaultValue: "4",
        descriptionZh: "网格列数。",
        descriptionEn: "Grid column count.",
      },
      {
        name: "tone",
        type: '"neutral" | "accent" | "warm"',
        defaultValue: '"neutral"',
        descriptionZh: "激活态图标点缀色调。",
        descriptionEn: "Active icon accent tone.",
      },
    ],
    renderDemo: (locale) => <PresetTileDemo locale={locale} />,
    renderThumbnail: (locale) => <PresetTileThumb locale={locale} />,
  },
  {
    slug: "select",
    name: "Select",
    nameZh: "下拉选择",
    exportName: "ToneSelect",
    category: "form",
    registryItem: "select",
    keywords: ["dropdown", "picker", "option", "选择框", "下拉"],
    code: `import { ToneSelect } from "@/components/ui/select";

export function Example() {
  return (
    <ToneSelect
      defaultValue="pnpm"
      options={[
        { value: "pnpm", label: "pnpm" },
        { value: "npm", label: "npm" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "ReadonlyArray<ToneSelectOption>",
        descriptionZh: "下拉选项数组。",
        descriptionEn: "Dropdown options.",
      },
      {
        name: "value",
        type: "string",
        descriptionZh: "当前选中值。",
        descriptionEn: "Selected value.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸阶梯（统一 .tone-field-surface）。",
        descriptionEn: "Trigger size scale on unified recessed field surface.",
      },
    ],
    renderDemo: (locale) => <SelectDemo locale={locale} />,
    renderThumbnail: (locale) => <SelectThumb locale={locale} />,
  },
  {
    slug: "combobox",
    name: "Combobox",
    nameZh: "可检索下拉框",
    exportName: "ToneCombobox",
    category: "form",
    registryItem: "combobox",
    keywords: ["autocomplete", "search", "select", "filter", "搜索选择", "联想框"],
    code: `import * as React from "react";
import { ToneCombobox } from "@/components/ui/combobox";

export function Example() {
  const [value, setValue] = React.useState<string | string[]>("tokyo");
  return (
    <ToneCombobox
      value={value}
      onChange={setValue}
      options={[
        { value: "tokyo", label: "Tokyo", count: 12 },
        { value: "singapore", label: "Singapore", count: 8 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "ReadonlyArray<ToneComboboxOption>",
        descriptionZh: "可检索选项列表。",
        descriptionEn: "Searchable option list.",
      },
      {
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否启用多选。",
        descriptionEn: "Enable multi-select mode.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸阶梯。",
        descriptionEn: "Trigger size scale.",
      },
    ],
    renderDemo: (locale) => <ComboboxDemo locale={locale} />,
    renderThumbnail: (locale) => <ComboboxThumb locale={locale} />,
  },
  {
    slug: "otp-input",
    name: "OTP Input",
    nameZh: "验证码输入",
    exportName: "ToneOtpInput",
    category: "form",
    registryItem: "otp-input",
    keywords: ["pin", "code", "verification", "2fa", "验证码", "一次性密码"],
    code: `import * as React from "react";
import { ToneOtpInput } from "@/components/ui/otp-input";

export function Example() {
  const [code, setCode] = React.useState("482");
  return <ToneOtpInput value={code} onChange={setCode} length={6} />;
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "验证码字符串。",
        descriptionEn: "Current OTP string.",
      },
      {
        name: "length",
        type: "number",
        defaultValue: "6",
        descriptionZh: "输入位数。",
        descriptionEn: "Number of slots.",
      },
    ],
    renderDemo: (locale) => <OtpInputDemo locale={locale} />,
    renderThumbnail: (locale) => <OtpInputThumb locale={locale} />,
  },
  {
    slug: "tag-input",
    name: "Tag Input",
    nameZh: "标签输入框",
    exportName: "ToneTagInput",
    category: "form",
    registryItem: "tag-input",
    keywords: ["chips", "tokens", "keywords", "tags", "标签输入"],
    code: `import * as React from "react";
import { ToneTagInput } from "@/components/ui/tag-input";

export function Example() {
  const [tags, setTags] = React.useState(["react", "base-ui"]);
  return <ToneTagInput value={tags} onChange={setTags} />;
}`,
    props: [
      {
        name: "value",
        type: "ReadonlyArray<string>",
        descriptionZh: "当前标签数组。",
        descriptionEn: "Current tag values.",
      },
      {
        name: "maxTags",
        type: "number",
        descriptionZh: "最大允许标签数量。",
        descriptionEn: "Maximum number of tags.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "输入容器尺寸阶梯。",
        descriptionEn: "Field container size scale.",
      },
    ],
    renderDemo: (locale) => <TagInputDemo locale={locale} />,
    renderThumbnail: (locale) => <TagInputThumb locale={locale} />,
  },
  {
    slug: "calendar",
    name: "Calendar",
    nameZh: "日历",
    exportName: "ToneCalendar",
    category: "form",
    registryItem: "calendar",
    keywords: ["date", "month", "grid", "schedule", "日历", "日期选择"],
    code: `import * as React from "react";
import { ToneCalendar } from "@/components/ui/calendar";

export function Example() {
  const [date, setDate] = React.useState("2026-12-10");
  return <ToneCalendar value={date} onChange={setDate} showTodayButton />;
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "受控 ISO 日期（YYYY-MM-DD）。",
        descriptionEn: "Controlled ISO date string.",
      },
      {
        name: "showTodayButton",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "显示「今天」快捷跳转按钮。",
        descriptionEn: "Show jump-to-today control.",
      },
    ],
    renderDemo: (locale) => <CalendarDemo locale={locale} />,
    renderThumbnail: (locale) => <CalendarThumb locale={locale} />,
  },
  {
    slug: "date-picker",
    name: "Date Picker",
    nameZh: "日期选择器",
    exportName: "ToneDatePicker",
    category: "form",
    registryItem: "date-picker",
    keywords: ["date", "calendar", "popover", "日期", "选择器"],
    code: `import * as React from "react";
import { ToneDatePicker } from "@/components/ui/date-picker";

export function Example() {
  const [date, setDate] = React.useState("2026-12-10");
  return <ToneDatePicker value={date} onChange={setDate} />;
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "ISO 日期字符串。",
        descriptionEn: "ISO date string.",
      },
      {
        name: "mobileSheet",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "移动端自动切换底部抽屉。",
        descriptionEn: "Use bottom sheet on small screens.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸阶梯。",
        descriptionEn: "Trigger size scale.",
      },
    ],
    renderDemo: (locale) => <DatePickerDemo locale={locale} />,
    renderThumbnail: (locale) => <DatePickerThumb locale={locale} />,
  },
  {
    slug: "date-range-picker",
    name: "Date Range Picker",
    nameZh: "日期范围选择",
    exportName: "ToneDateRangePicker",
    category: "form",
    registryItem: "patterns",
    keywords: ["range", "period", "preset", "calendar", "日期范围", "区间"],
    code: `import { ToneDateRangePicker } from "@/components/tone/patterns";

export function Example() {
  return (
    <ToneDateRangePicker
      defaultValue={{ from: "2026-12-01", to: "2026-12-14" }}
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "ToneDateRange",
        descriptionZh: "受控起止日期对象（from / to）。",
        descriptionEn: "Controlled from/to date range.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "语言与快捷区间文案。",
        descriptionEn: "Locale for labels and presets.",
      },
    ],
    renderDemo: (locale) => <DateRangePickerDemo locale={locale} />,
    renderThumbnail: (locale) => <DateRangePickerThumb locale={locale} />,
  },
  {
    slug: "file-dropzone",
    name: "File Dropzone",
    nameZh: "文件拖拽上传",
    exportName: "ToneFileDropzone",
    category: "form",
    registryItem: "file-dropzone",
    keywords: ["upload", "drag", "drop", "file", "上传", "文件拖拽"],
    code: `import * as React from "react";
import { ToneFileDropzone } from "@/components/ui/file-dropzone";

export function Example() {
  const [files, setFiles] = React.useState([
    { id: "1", name: "tokens.json", size: "18 KB", progress: 100 },
  ]);
  return (
    <ToneFileDropzone
      files={files}
      onRemoveFile={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
    />
  );
}`,
    props: [
      {
        name: "files",
        type: "ReadonlyArray<ToneUploadFile>",
        descriptionZh: "已选文件及上传进度列表。",
        descriptionEn: "Uploaded or queued files.",
      },
      {
        name: "accept",
        type: "string",
        descriptionZh: "允许的文件 MIME/后缀。",
        descriptionEn: "Accepted file types.",
      },
    ],
    renderDemo: (locale) => <FileDropzoneDemo locale={locale} />,
    renderThumbnail: (locale) => <FileDropzoneThumb locale={locale} />,
  },
  {
    slug: "form",
    name: "Form",
    nameZh: "表单",
    exportName: "ToneForm",
    category: "form",
    registryItem: "form",
    keywords: ["fieldset", "validation", "submit", "errors", "表单", "校验"],
    code: `import * as React from "react";
import { ToneForm, ToneFieldset } from "@/components/ui/form";
import { ToneField } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [saved, setSaved] = React.useState(false);
  return (
    <ToneForm
      errors={{ project: "At least 3 characters" }}
      onFormSubmit={() => setSaved(true)}
    >
      <ToneFieldset legend="Project">
        <ToneField name="project" label="Project name" required>
          <ToneInput name="project" defaultValue="tn" />
        </ToneField>
      </ToneFieldset>
      <ToneButton type="submit">{saved ? "Saved" : "Submit"}</ToneButton>
    </ToneForm>
  );
}`,
    props: [
      {
        name: "errors",
        type: "Record<string, string | string[]>",
        descriptionZh: "服务端或外部字段错误映射，自动显示在对应 ToneField 上。",
        descriptionEn: "Field error map propagated to nested ToneField.",
      },
      {
        name: "onFormSubmit",
        type: "(values: Record<string, unknown>) => void",
        descriptionZh: "校验通过后的表单值回调。",
        descriptionEn: "Submit callback with parsed values.",
      },
    ],
    renderDemo: (locale) => <FormDemo locale={locale} />,
    renderThumbnail: (locale) => <FormThumb locale={locale} />,
  },
  {
    slug: "field",
    name: "Field",
    nameZh: "表单项",
    exportName: "ToneField",
    category: "form",
    registryItem: "field",
    keywords: ["form", "error", "hint", "a11y", "base-ui", "表单项", "校验提示"],
    code: `import { ToneField, ToneFieldLabel, ToneFieldDescription, ToneFieldError } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";

export function Example() {
  return (
    <ToneField name="email" required invalid>
      <ToneFieldLabel>Work email</ToneFieldLabel>
      <ToneInput defaultValue="invalid-email" />
      <ToneFieldDescription>Used for build alerts</ToneFieldDescription>
      <ToneFieldError message="Enter a valid email" />
    </ToneField>
  );
}`,
    props: [
      {
        name: "name",
        type: "string",
        descriptionZh: "字段名，用于自动消费 ToneForm 的 errors 映射。",
        descriptionEn: "Field key matching ToneForm errors map.",
      },
      {
        name: "error",
        type: "React.ReactNode",
        descriptionZh: "校验错误文案并自动联动 aria-invalid。",
        descriptionEn: "Validation error message.",
      },
    ],
    renderDemo: (locale) => <FieldDemo locale={locale} />,
    renderThumbnail: (locale) => <FieldThumb locale={locale} />,
  },
  {
    slug: "field-group",
    name: "Field Group",
    nameZh: "表单项分组",
    exportName: "ToneFieldGroup",
    category: "form",
    registryItem: "patterns",
    keywords: ["fieldset", "grid", "columns", "form", "表单分组"],
    wideStage: true,
    code: `import { ToneFieldGroup } from "@/components/tone/patterns";
import { ToneField } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";

export function Example() {
  return (
    <ToneFieldGroup legend="Billing Profile" columns={2}>
      <ToneField label="Organization"><ToneInput defaultValue="Tone Labs" /></ToneField>
      <ToneField label="Tax ID"><ToneInput defaultValue="US-94-2026" /></ToneField>
    </ToneFieldGroup>
  );
}`,
    props: [
      {
        name: "legend",
        type: "React.ReactNode",
        descriptionZh: "分组标题。",
        descriptionEn: "Group heading.",
      },
      {
        name: "columns",
        type: "1 | 2",
        defaultValue: "1",
        descriptionZh: "表单网格列数。",
        descriptionEn: "Responsive column count.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-lg">
        <ToneFieldGroup
          legend={resolveLocaleCopy(locale, "components-form", "账单主体", "Billing Profile")}
          columns={2}
        >
          <ToneField
            label={resolveLocaleCopy(locale, "components-form", "组织名称", "Organization")}
            required
          >
            <ToneInput locale={locale} defaultValue="Tone Labs" />
          </ToneField>
          <ToneField label={resolveLocaleCopy(locale, "components-form", "税号", "Tax ID")}>
            <ToneInput locale={locale} defaultValue="US-94-2026" />
          </ToneField>
        </ToneFieldGroup>
      </div>
    ),
    renderThumbnail: (locale) => <FieldGroupThumb locale={locale} />,
  },
  {
    slug: "filter-bar",
    name: "Filter Bar",
    nameZh: "条件筛选条",
    exportName: "ToneFilterBar",
    category: "form",
    registryItem: "patterns",
    keywords: ["query", "rules", "views", "faceted", "筛选器", "过滤"],
    wideStage: true,
    code: `import { ToneFilterBar } from "@/components/tone/patterns";

export function Example() {
  return (
    <ToneFilterBar
      fields={[
        {
          id: "status",
          label: "Status",
          options: [
            { value: "open", label: "Open" },
            { value: "done", label: "Done" },
          ],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "fields",
        type: "ReadonlyArray<ToneFilterFieldDef>",
        descriptionZh: "可筛选字段定义。",
        descriptionEn: "Filterable field definitions.",
      },
      {
        name: "savedViews",
        type: "ReadonlyArray<ToneSavedView>",
        descriptionZh: "快捷视图预设。",
        descriptionEn: "Saved filter view presets.",
      },
    ],
    renderDemo: (locale) => <FilterBarDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {resolveLocaleCopy(locale, "components-form", "状态：打开 ×", "Status: Open ×")}
        </span>
        <span className="rounded-[var(--tone-radius-sm)] border border-dashed border-[var(--tone-border-strong)] px-2 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {resolveLocaleCopy(locale, "components-form", "+ 筛选", "+ Filter")}
        </span>
      </div>
    ),
  },
  {
    slug: "time-picker",
    name: "Time Picker",
    nameZh: "时间选择器",
    exportName: "ToneTimePicker",
    category: "form",
    registryItem: "time-picker",
    keywords: ["time", "clock", "hour", "minute", "schedule", "时间选择", "时钟"],
    code: `import * as React from "react";
import { ToneTimePicker } from "@/components/ui/time-picker";

export function Example() {
  const [time, setTime] = React.useState("09:30");
  return (
    <ToneTimePicker
      value={time}
      onChange={setTime}
      minuteStep={5}
      presets={["09:00", "13:30", "18:00"]}
      showNowButton
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "受控 24 小时制时间字符串（HH:mm 或 HH:mm:ss）。",
        descriptionEn: "Controlled 24-hour time string (HH:mm or HH:mm:ss).",
      },
      {
        name: "onChange",
        type: "(time: string) => void",
        descriptionZh: "时间变更回调。",
        descriptionEn: "Callback fired when time changes.",
      },
      {
        name: "showSeconds",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否启用秒列并输出 HH:mm:ss。",
        descriptionEn: "Include seconds column and output HH:mm:ss.",
      },
      {
        name: "minuteStep",
        type: "number",
        defaultValue: "1",
        descriptionZh: "分钟滚轮步长。",
        descriptionEn: "Minute selection interval.",
      },
      {
        name: "use12Hour",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示 AM/PM 12 小时制视图（底层值仍保持 24h 格式）。",
        descriptionEn: "Display 12-hour AM/PM controls while preserving 24h string values.",
      },
      {
        name: "presets",
        type: "ReadonlyArray<ToneTimePreset | string>",
        descriptionZh: "快捷时间预设按钮。",
        descriptionEn: "Quick time preset chips.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸阶梯。",
        descriptionEn: "Trigger size scale.",
      },
    ],
    renderDemo: (locale) => <TimePickerDemo locale={locale} />,
    renderThumbnail: (locale) => <TimePickerThumb locale={locale} />,
  },
  {
    slug: "date-time-picker",
    name: "Date Time Picker",
    nameZh: "日期时间选择器",
    exportName: "ToneDateTimePicker",
    category: "form",
    registryItem: "time-picker",
    keywords: ["datetime", "calendar", "timestamp", "schedule", "日期时间", "定时"],
    code: `import * as React from "react";
import { ToneDateTimePicker } from "@/components/ui/time-picker";

export function Example() {
  const [value, setValue] = React.useState("2026-12-10T14:30");
  return (
    <ToneDateTimePicker
      value={value}
      onChange={setValue}
      minuteStep={15}
      showNowButton
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "受控 ISO 日期时间字符串（YYYY-MM-DDTHH:mm）。",
        descriptionEn: "Controlled date-time string (YYYY-MM-DDTHH:mm).",
      },
      {
        name: "onChange",
        type: "(dateTime: string) => void",
        descriptionZh: "日期或时间变更回调。",
        descriptionEn: "Callback fired when date or time changes.",
      },
      {
        name: "minDate",
        type: "string",
        descriptionZh: "允许选择的最早日期（YYYY-MM-DD）。",
        descriptionEn: "Minimum selectable ISO date.",
      },
      {
        name: "maxDate",
        type: "string",
        descriptionZh: "允许选择的最晚日期（YYYY-MM-DD）。",
        descriptionEn: "Maximum selectable ISO date.",
      },
      {
        name: "minuteStep",
        type: "number",
        defaultValue: "1",
        descriptionZh: "时间面板的分钟步长。",
        descriptionEn: "Minute step in the time column.",
      },
      {
        name: "showSeconds",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否启用秒级精度。",
        descriptionEn: "Enable seconds selection.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸阶梯。",
        descriptionEn: "Trigger size scale.",
      },
    ],
    renderDemo: (locale) => <DateTimePickerDemo locale={locale} />,
    renderThumbnail: (locale) => <DateTimePickerThumb locale={locale} />,
  },
  {
    slug: "tree-select",
    name: "Tree Select",
    nameZh: "树形选择器",
    exportName: "ToneTreeSelect",
    category: "form",
    registryItem: "tree-select",
    keywords: ["tree", "hierarchy", "dropdown", "nested", "multi-select", "树形选择", "层级"],
    code: `import { ToneTreeSelect } from "@/components/ui/tree-select";

export function Example() {
  return (
    <ToneTreeSelect
      defaultValue="primitives"
      showPath
      defaultExpandAll
      nodes={[
        {
          value: "core",
          label: "Core System",
          selectable: false,
          children: [
            { value: "tokens", label: "Tokens", badge: "L0" },
            { value: "primitives", label: "Primitives", badge: "L1" },
          ],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "nodes",
        type: "ReadonlyArray<ToneTreeSelectNode>",
        descriptionZh: "树形层级节点数据，支持 badge、icon 与 selectable 控制。",
        descriptionEn: "Hierarchical tree nodes with optional badge, icon, and selectable flag.",
      },
      {
        name: "value",
        type: "string | string[]",
        descriptionZh: "受控选中值（单选为 string，多选为 string[]）。",
        descriptionEn: "Controlled selected node value(s).",
      },
      {
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "开启多选标签模式。",
        descriptionEn: "Enable multi-select chip mode.",
      },
      {
        name: "searchable",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "内置关键词过滤并自动展开匹配分支。",
        descriptionEn: "Enable inline search filtering across tree branches.",
      },
      {
        name: "showPath",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "单选时在触发器展示完整祖先路径。",
        descriptionEn: "Display full ancestor path in the trigger for single selection.",
      },
      {
        name: "maxTagCount",
        type: "number",
        defaultValue: "2",
        descriptionZh: "多选模式下最多展示的标签数，超出折叠为 +N。",
        descriptionEn: "Max visible chips in multi-select before collapsing to +N.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸阶梯。",
        descriptionEn: "Trigger size scale.",
      },
    ],
    renderDemo: (locale) => <TreeSelectDemo locale={locale} />,
    renderThumbnail: (locale) => <TreeSelectThumb locale={locale} />,
  },
  {
    slug: "cascader",
    name: "Cascader",
    nameZh: "级联选择器",
    exportName: "ToneCascader",
    category: "form",
    registryItem: "tree-select",
    keywords: ["cascader", "finder", "columns", "region", "path", "级联选择", "多级联动"],
    code: `import { ToneCascader } from "@/components/ui/tree-select";

export function Example() {
  return (
    <ToneCascader
      defaultValue={["ap", "tokyo", "ap-ne-1a"]}
      options={[
        {
          value: "ap",
          label: "Asia-Pacific",
          children: [
            {
              value: "tokyo",
              label: "Tokyo",
              children: [{ value: "ap-ne-1a", label: "ap-northeast-1a" }],
            },
          ],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "ReadonlyArray<ToneCascaderOption>",
        descriptionZh: "多级嵌套级联选项数组。",
        descriptionEn: "Nested multi-level cascader options.",
      },
      {
        name: "value",
        type: "ReadonlyArray<string>",
        descriptionZh: "受控选中路径值数组。",
        descriptionEn: "Controlled selected path values.",
      },
      {
        name: "onChange",
        type: "(path: string[], selectedOptions: ToneCascaderOption[]) => void",
        descriptionZh: "选择路径变化时的回调，同时返回匹配节点对象。",
        descriptionEn: "Callback returning selected value path and option objects.",
      },
      {
        name: "expandTrigger",
        type: '"click" | "hover"',
        defaultValue: '"click"',
        descriptionZh: "展开下一级菜单列的交互方式。",
        descriptionEn: "Interaction that expands child columns.",
      },
      {
        name: "changeOnSelect",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "允许点击非叶子节点时立即提交路径。",
        descriptionEn: "Allow committing intermediate non-leaf levels on click.",
      },
      {
        name: "separator",
        type: "string",
        defaultValue: '" / "',
        descriptionZh: "触发器路径文本分隔符。",
        descriptionEn: "Separator rendered between path segments.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸阶梯。",
        descriptionEn: "Trigger size scale.",
      },
    ],
    renderDemo: (locale) => <CascaderDemo locale={locale} />,
    renderThumbnail: (locale) => <CascaderThumb locale={locale} />,
  },
  {
    slug: "mention-input",
    name: "Mention Input",
    nameZh: "提及输入框",
    exportName: "ToneMentionInput",
    category: "form",
    registryItem: "mention-input",
    keywords: ["mention", "at", "slash", "autocomplete", "textarea", "提及", "艾特", "斜杠命令"],
    code: `import { ToneMentionInput } from "@/components/ui/mention-input";

export function Example() {
  return (
    <ToneMentionInput
      triggers={["@", "#", "/"]}
      items={[
        { id: "lin", label: "Lin Chen", value: "lin", trigger: "@", description: "Design Systems" },
        { id: "tokens", label: "tokens", trigger: "#", meta: "L0" },
        { id: "ship", label: "ship", trigger: "/", description: "Mark ready to ship" },
      ]}
      placeholder="Type @ to mention or / for commands..."
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "受控输入文本。",
        descriptionEn: "Controlled input text.",
      },
      {
        name: "items",
        type: "ReadonlyArray<ToneMentionItem>",
        descriptionZh: "静态联想候选项，可按 trigger 区分 @ / # / /。",
        descriptionEn: "Static suggestion items optionally scoped per trigger character.",
      },
      {
        name: "getItems",
        type: "(trigger: string, query: string) => ReadonlyArray<ToneMentionItem>",
        descriptionZh: "动态检索提供函数（优先级高于静态 items）。",
        descriptionEn: "Dynamic suggestion provider overriding static items.",
      },
      {
        name: "triggers",
        type: "ReadonlyArray<ToneMentionTrigger>",
        defaultValue: '["@", "#", "/"]',
        descriptionZh: "触发浮层联想的前缀字符集合。",
        descriptionEn: "Trigger characters that open the floating mention menu.",
      },
      {
        name: "onSelectMention",
        type: "(selection: ToneMentionSelection) => void",
        descriptionZh: "选中某条联想项后的结构化回调。",
        descriptionEn: "Structured callback fired when a suggestion is inserted.",
      },
      {
        name: "multiline",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "多行文本域或单行输入框切换。",
        descriptionEn: "Toggle between textarea and single-line input.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "输入框尺寸阶梯。",
        descriptionEn: "Input size scale.",
      },
    ],
    renderDemo: (locale) => <MentionInputDemo locale={locale} />,
    renderThumbnail: (locale) => <MentionInputThumb locale={locale} />,
  },
  {
    slug: "color-picker",
    name: "Color Picker",
    nameZh: "颜色选择器",
    exportName: "ToneColorPicker",
    category: "form",
    registryItem: "color-picker",
    keywords: ["color", "swatch", "oklch", "hex", "rgb", "alpha", "取色器", "颜色选择"],
    code: `import * as React from "react";
import { ToneColorPicker } from "@/components/ui/color-picker";

export function Example() {
  const [color, setColor] = React.useState("oklch(0.606 0.214 256.4)");
  return (
    <ToneColorPicker
      value={color}
      onChange={setColor}
      defaultFormat="oklch"
      showAlpha
      showCopy
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "受控颜色字符串（支持 HEX、RGB/RGBA、OKLCH）。",
        descriptionEn: "Controlled color string in HEX, RGB/RGBA, or OKLCH.",
      },
      {
        name: "onChange",
        type: "(color: string) => void",
        descriptionZh: "颜色变更回调，按当前激活格式输出。",
        descriptionEn: "Callback fired with the color formatted in the active format.",
      },
      {
        name: "defaultFormat",
        type: '"hex" | "rgb" | "oklch"',
        defaultValue: '"hex"',
        descriptionZh: "非受控初始色值输出格式标签页。",
        descriptionEn: "Uncontrolled initial color format tab.",
      },
      {
        name: "format",
        type: '"hex" | "rgb" | "oklch"',
        descriptionZh: "受控色值输出格式标签页，需配合 onFormatChange 使用。",
        descriptionEn: "Controlled color format tab; pair with onFormatChange.",
      },
      {
        name: "onFormatChange",
        type: "(format: ToneColorFormat) => void",
        descriptionZh: "色值输出格式切换回调。",
        descriptionEn: "Callback fired when the active color format tab changes.",
      },
      {
        name: "formats",
        type: 'ReadonlyArray<"hex" | "rgb" | "oklch">',
        defaultValue: '["hex", "rgb", "oklch"]',
        descriptionZh: "限定可选色值格式列表；仅传一项时自动隐藏格式切换栏。",
        descriptionEn: "Restrict available format tabs; single-item hides the format switcher.",
      },
      {
        name: "showAlpha",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "是否启用透明度轨道与 Alpha 通道输出。",
        descriptionEn: "Enable opacity slider and alpha channel output.",
      },
      {
        name: "swatches",
        type: "ReadonlyArray<string | ToneColorSwatch>",
        descriptionZh: "快捷预设色板（传空数组可隐藏）。",
        descriptionEn: "Preset swatch palette (pass empty array to hide).",
      },
      {
        name: "showCopy",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "面板内显示一键复制色值按钮。",
        descriptionEn: "Show copy color button inside the popover.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸阶梯。",
        descriptionEn: "Trigger size scale.",
      },
    ],
    renderDemo: (locale) => <ColorPickerDemo locale={locale} />,
    renderThumbnail: (locale) => <ColorPickerThumb locale={locale} />,
  },
  {
    slug: "rich-text-editor",
    name: "Rich Text Editor",
    nameZh: "富文本编辑器",
    exportName: "ToneRichTextEditor",
    category: "form",
    registryItem: "rich-text-editor",
    keywords: [
      "rich text",
      "editor",
      "tiptap",
      "prosemirror",
      "wysiwyg",
      "markdown",
      "富文本",
      "编辑器",
    ],
    code: `import { ToneRichTextEditor } from "@/components/ui/rich-text-editor";

export function Example() {
  return (
    <ToneRichTextEditor
      defaultValue="<p>Release window locked for Thursday. All <strong>edge nodes</strong> roll out by region.</p>"
      showWordCount
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "受控 HTML 内容。",
        descriptionEn: "Controlled HTML content.",
      },
      {
        name: "defaultValue",
        type: "string",
        descriptionZh: "非受控初始 HTML 内容。",
        descriptionEn: "Uncontrolled initial HTML content.",
      },
      {
        name: "onChange",
        type: "(html: string, plainText: string) => void",
        descriptionZh: "内容变更回调，返回 HTML 与纯文本。",
        descriptionEn: "Fired on content update with HTML and plain text.",
      },
      {
        name: "showToolbar",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "显示顶部格式化工具栏。",
        descriptionEn: "Show formatting toolbar above the editor surface.",
      },
      {
        name: "showWordCount",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "在底部显示实时词数与字符统计。",
        descriptionEn: "Show live word and character count footer.",
      },
      {
        name: "minHeight",
        type: "number | string",
        defaultValue: "140",
        descriptionZh: "编辑区最小高度。",
        descriptionEn: "Minimum height of the editable surface.",
      },
    ],
    renderDemo: (locale) => {
      if (resolvedHeavyRichText) {
        const Resolved = resolvedHeavyRichText.RichTextEditorHeavyDemo;
        return <Resolved locale={locale} />;
      }
      return (
        <React.Suspense
          fallback={
            <div className="flex h-44 w-full max-w-xl items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {resolveLocaleCopy(
                locale,
                "components-form",
                "加载富文本编辑器...",
                "Loading rich text editor..."
              )}
            </div>
          }
        >
          <LazyRichTextEditorDemo locale={locale} />
        </React.Suspense>
      );
    },
    renderThumbnail: (locale) => <RichTextEditorThumb locale={locale} />,
  },
  {
    slug: "signature-pad",
    name: "Signature Pad",
    nameZh: "手写签名板",
    exportName: "ToneSignaturePad",
    category: "form",
    registryItem: "signature-pad",
    keywords: [
      "signature",
      "sign",
      "canvas",
      "draw",
      "handwriting",
      "contract",
      "签名",
      "手写",
      "签章",
    ],
    code: `import * as React from "react";
import { ToneSignaturePad } from "@/components/ui/signature-pad";

export function Example() {
  const [, setSignature] = React.useState<string | null>(null);
  return <ToneSignaturePad height={176} onChange={setSignature} />;
}`,
    props: [
      {
        name: "height",
        type: "number",
        defaultValue: "176",
        descriptionZh: "画布高度（像素）。",
        descriptionEn: "Canvas height in pixels.",
      },
      {
        name: "strokeWidth",
        type: "number",
        defaultValue: "2.2",
        descriptionZh: "基础笔触线宽（支持压感动态缩放）。",
        descriptionEn: "Base stroke width scaled dynamically by pointer pressure.",
      },
      {
        name: "showBaseline",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "是否显示底部签名基线引导。",
        descriptionEn: "Show subtle dashed signature baseline.",
      },
      {
        name: "onChange",
        type: "(dataUrl: string | null) => void",
        descriptionZh: "每笔结束或清空时返回高清 PNG DataURL。",
        descriptionEn: "Emits PNG data URL after each stroke or null when cleared.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-md">
        <ToneSignaturePad locale={locale} height={168} />
      </div>
    ),
    renderThumbnail: (locale) => (
      <div data-tone-interactive="" className="w-full max-w-[264px]">
        <ToneSignaturePad
          locale={locale}
          height={74}
          placeholder={resolveLocaleCopy(locale, "components-form", "手写签名", "Sign here")}
        />
      </div>
    ),
  },
  {
    slug: "transfer",
    name: "Transfer",
    nameZh: "双栏穿梭框",
    exportName: "ToneTransfer",
    category: "form",
    registryItem: "transfer",
    wideStage: true,
    keywords: [
      "transfer",
      "dual-list",
      "assign",
      "move",
      "select",
      "permissions",
      "穿梭框",
      "双栏选择",
    ],
    code: `import { ToneTransfer } from "@/components/ui/transfer";

export function Example() {
  return (
    <ToneTransfer
      items={[
        { id: "tokens", label: "Design Tokens", description: "Read & export" },
        { id: "deploy", label: "Production Deploy", description: "Cloudflare Pages" },
        { id: "audit", label: "Visual Audit", description: "Automated gate" },
      ]}
      defaultValue={["tokens"]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "readonly ToneTransferItem[]",
        descriptionZh: "全部可分配条目列表。",
        descriptionEn: "Complete list of transferable items.",
      },
      {
        name: "value",
        type: "readonly string[]",
        descriptionZh: "受控右侧已选条目 ID 数组。",
        descriptionEn: "Controlled target item IDs.",
      },
      {
        name: "defaultValue",
        type: "readonly string[]",
        defaultValue: "[]",
        descriptionZh: "非受控初始已选条目 ID 数组。",
        descriptionEn: "Initial target item IDs.",
      },
      {
        name: "onChange",
        type: "(nextTargetIds: string[]) => void",
        descriptionZh: "条目转移后的回调。",
        descriptionEn: "Callback fired when target IDs change.",
      },
      {
        name: "titles",
        type: "readonly [string, string]",
        descriptionZh: "左右双栏标题元组。",
        descriptionEn: "Source and target pane titles.",
      },
      {
        name: "searchable",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "是否在双栏内置搜索筛选框。",
        descriptionEn: "Enable inline search input in both panes.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-xl">
        <ToneTransfer
          locale={locale}
          titles={[
            resolveLocaleCopy(locale, "components-form", "可选权限", "Available"),
            resolveLocaleCopy(locale, "components-form", "已分配", "Assigned"),
          ]}
          defaultValue={["tokens", "audit"]}
          items={[
            {
              id: "tokens",
              label: resolveLocaleCopy(locale, "components-form", "令牌发布", "Token Publish"),
              description: "SSOT schema",
            },
            {
              id: "audit",
              label: resolveLocaleCopy(locale, "components-form", "视觉体检", "Visual Gate"),
              description: "52 rules",
            },
            {
              id: "deploy",
              label: resolveLocaleCopy(locale, "components-form", "生产部署", "Edge Deploy"),
              description: "Cloudflare",
            },
            {
              id: "billing",
              label: resolveLocaleCopy(locale, "components-form", "账单管理", "Billing Admin"),
              description: "Invoices",
            },
            {
              id: "webhooks",
              label: resolveLocaleCopy(locale, "components-form", "事件回调", "Webhooks"),
              description: "HMAC-SHA256",
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: (locale) => <TransferThumb locale={locale} />,
  },
];
