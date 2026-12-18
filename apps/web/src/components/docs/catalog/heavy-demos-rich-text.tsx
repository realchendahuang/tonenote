import { ToneRichTextEditor } from "@registry/systems/brands/tone/modules/ui/rich-text-editor";
import type { Locale } from "@tonenote/core";
import { useLocaleCopy } from "@/lib/i18n";

export function RichTextEditorHeavyDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-form", locale);
  return (
    <div className="w-full max-w-xl">
      <ToneRichTextEditor
        locale={locale}
        defaultValue={t(
          "<p>周四发布窗口已锁定，所有<strong>边缘节点</strong>将按地域依次完成灰度升级。</p>",
          "<p>Release window locked for Thursday. All <strong>edge nodes</strong> will roll out by region.</p>"
        )}
        showWordCount
      />
    </div>
  );
}
