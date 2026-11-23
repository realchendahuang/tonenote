import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Flame,
  FlaskConical,
  MapPin,
  ScrollText,
  Shield,
  Sparkles,
  Sword,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  RpgBadge,
  RpgButton,
  RpgCrestMark,
  RpgFrame,
  RpgIcon,
  RpgMeter,
  RpgTabs,
  type RpgLocale,
} from "../primitives";

interface CompanionSpec {
  id: string;
  name: { zh: string; en: string };
  title: { zh: string; en: string };
  oath: { zh: string; en: string };
  level: number;
  maxHp: number;
  maxMp: number;
  maxXp: number;
  initialHp: number;
  initialMp: number;
  initialXp: number;
  sigil: typeof Sword;
  crestCode: string;
}

const PARTY_COMPANIONS: CompanionSpec[] = [
  {
    id: "seren",
    name: { zh: "瑟伦·维尔", en: "Seren Vale" },
    title: { zh: "余烬守灯骑士", en: "Ember Warden" },
    oath: {
      zh: "以烬铁剑盾护持灰谷商道，绝不让沉钟古塔的守火熄灭。",
      en: "Sworn to keep the lantern road open through the ash fog and guard the Sunken Belltower.",
    },
    level: 8,
    maxHp: 120,
    maxMp: 50,
    maxXp: 600,
    initialHp: 94,
    initialMp: 36,
    initialXp: 430,
    sigil: Sword,
    crestCode: "ASH-WARD-01",
  },
  {
    id: "kaelen",
    name: { zh: "凯伦·奥林", en: "Kaelen Orin" },
    title: { zh: "古卷符文书记官", en: "Ashvale Runescribe" },
    oath: {
      zh: "破译泥金残卷上的星盘咒印，以蓝宝石秘法稳固旧桥结界。",
      en: "Deciphers illuminated star-charts and binds sapphire wards across the cracked viaduct.",
    },
    level: 7,
    maxHp: 84,
    maxMp: 110,
    maxXp: 500,
    initialHp: 68,
    initialMp: 82,
    initialXp: 365,
    sigil: Wand2,
    crestCode: "ASH-RUNE-04",
  },
  {
    id: "lyra",
    name: { zh: "莱拉·索恩", en: "Lyra Thorn" },
    title: { zh: "灰林提灯游侠", en: "Lantern Ranger" },
    oath: {
      zh: "熟悉每条通往遗忘盐矿的暗径，为旅队提前勘察瘴雾与伏兵。",
      en: "Maps every hidden trail beneath the salt quarries and tracks mist-wraiths before dusk.",
    },
    level: 8,
    maxHp: 102,
    maxMp: 64,
    maxXp: 600,
    initialHp: 88,
    initialMp: 48,
    initialXp: 510,
    sigil: Compass,
    crestCode: "ASH-PATH-09",
  },
];

interface LoreCodexEntry {
  id: string;
  chapter: string;
  region: { zh: string; en: string };
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  note: { zh: string; en: string };
  rarityTone: "gold" | "hp" | "mp" | "xp";
  tag: { zh: string; en: string };
}

const LORE_CODEX: LoreCodexEntry[] = [
  {
    id: "belltower",
    chapter: "FOLIO I",
    region: { zh: "沉钟湿地", en: "Sunken Marsh" },
    title: { zh: "沉钟古塔与三响铜铎", en: "The Sunken Belltower" },
    summary: {
      zh: "第四纪元初建的青铜望塔半没于灰雾沼泽，每逢朔月仍会传出无人敲响的钟鸣。",
      en: "A bronze watchtower half-swallowed by ash bog whose submerged bell still tolls on new moons.",
    },
    note: {
      zh: "公会勘录：携提灯印章者在塔底石碑处可获得 +2 感知检定加值。",
      en: "Guild note: Bearers of an Ashvale Lantern Seal gain +2 WIS checks near the lower plinth.",
    },
    rarityTone: "gold",
    tag: { zh: "核心圣所", en: "SANCTUM" },
  },
  {
    id: "cinder-tavern",
    chapter: "FOLIO II",
    region: { zh: "灰谷北隘", en: "North Pass" },
    title: { zh: "余烬提灯酒馆与悬赏板", en: "The Cinder Lantern Tavern" },
    summary: {
      zh: "黑曜橡木大梁下聚集着退伍剑士、行商与抄经师，壁炉旁永远挂着待领的火漆委托。",
      en: "Beneath smoke-darkened oak beams, scouts and scribes trade wax-sealed bounties by the hearth.",
    },
    note: {
      zh: "旅队在此长休一晚可回复全部生命值与奥术法力，并刷新酒馆流言。",
      en: "A full hearth rest restores maximum HP and MP while unlocking fresh rumor branches.",
    },
    rarityTone: "hp",
    tag: { zh: "旅队据点", en: "HAVEN" },
  },
  {
    id: "azure-vault",
    chapter: "FOLIO III",
    region: { zh: "盐晶地窟", en: "Salt Caverns" },
    title: { zh: "蔚蓝星盘密库", en: "Vault of the Sapphire Astrolabe" },
    summary: {
      zh: "封印着旧纪元星象仪与蓝宝石魔力匣，石门仅响应刻有双菱纹的公会铜钥。",
      en: "Seals an old-era brass astrolabe and sapphire mana phials behind a double-diamond lock.",
    },
    note: {
      zh: "推荐小队法力储备高于 40 MP 后再尝试解印，避免奥术反噬。",
      en: "Recommended 40+ MP reserve before turning the ward rings to avoid arcane feedback.",
    },
    rarityTone: "mp",
    tag: { zh: "奥术遗迹", en: "ARCANA" },
  },
  {
    id: "moss-charter",
    chapter: "FOLIO IV",
    region: { zh: "翡翠阶谷", en: "Emerald Terraces" },
    title: { zh: "药草师同盟与翠绿契约", en: "Herbalist Compact of Ashvale" },
    summary: {
      zh: "梯田温室培育着抗雾银叶与红宝石解毒草，为远征队提供稳定炼金补给。",
      en: "Terraced glasshouses cultivate silverleaf and ruby cordial herbs for deep-marsh expeditions.",
    },
    note: {
      zh: "完成护送商队委托后可永久解锁精良级生命药瓶配方。",
      en: "Escorting the spring caravan unlocks uncommon Ruby Flask alchemy recipes.",
    },
    rarityTone: "xp",
    tag: { zh: "炼金补给", en: "ALCHEMY" },
  },
];

export default function FantasyRpgLanding({ locale = "zh" }: { locale?: RpgLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState<string>("seren");
  const [vitals, setVitals] = React.useState<
    Record<string, { hp: number; mp: number; xp: number }>
  >({
    seren: { hp: 94, mp: 36, xp: 430 },
    kaelen: { hp: 68, mp: 82, xp: 365 },
    lyra: { hp: 88, mp: 48, xp: 510 },
  });
  const [selectedCodexId, setSelectedCodexId] = React.useState<string>("belltower");
  const [bannerNotice, setBannerNotice] = React.useState<string | null>(null);

  const companion = PARTY_COMPANIONS.find((c) => c.id === activeId) ?? PARTY_COMPANIONS[0];
  const currentVitals = vitals[companion.id] ?? {
    hp: companion.initialHp,
    mp: companion.initialMp,
    xp: companion.initialXp,
  };

  const adjustVital = (
    deltaHp: number,
    deltaMp: number,
    deltaXp: number,
    msgZh: string,
    msgEn: string
  ) => {
    setVitals((prev) => {
      const cur = prev[companion.id] ?? {
        hp: companion.initialHp,
        mp: companion.initialMp,
        xp: companion.initialXp,
      };
      return {
        ...prev,
        [companion.id]: {
          hp: Math.max(0, Math.min(companion.maxHp, cur.hp + deltaHp)),
          mp: Math.max(0, Math.min(companion.maxMp, cur.mp + deltaMp)),
          xp: Math.max(0, Math.min(companion.maxXp, cur.xp + deltaXp)),
        },
      };
    });
    setBannerNotice(isZh ? msgZh : msgEn);
  };

  return (
    <div className="rpg-root rpg-parchment min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Realm Chronicle Ribbon */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rpg-border)] pb-5">
          <div className="flex min-w-0 items-center gap-3">
            <RpgCrestMark className="h-9 w-9 shrink-0 text-[var(--rpg-ink)]" />
            <div className="min-w-0">
              <div className="rpg-display truncate text-base font-bold text-[var(--rpg-ink)]">
                {isZh ? "烬谷编年史 · ASHVALE" : "CHRONICLE OF ASHVALE"}
              </div>
              <div className="rpg-mono text-[10px] tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                {isZh ? "第四纪元 · 守灯人公会卷轴" : "ERA IV · LANTERN WARDEN FOLIO"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <RpgBadge tone="gold">
              <RpgIcon icon={Flame} size="xs" />
              <span>{isZh ? "火炉守夜：开启" : "HEARTH VIGIL: LIT"}</span>
            </RpgBadge>
            <RpgBadge tone="xp">
              <RpgIcon icon={Crown} size="xs" />
              <span>{isZh ? "小队 3/3 就绪" : "PARTY 3/3 READY"}</span>
            </RpgBadge>
          </div>
        </header>

        {/* Hero Scroll Chronicle Banner */}
        <section className="mb-10">
          <RpgFrame className="p-6 sm:p-9">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <RpgBadge tone="plate">
                    <RpgIcon icon={ScrollText} size="xs" />
                    <span>{isZh ? "卷首序言 · 泥金手抄本" : "PROLOGUE · ILLUMINATED CODEX"}</span>
                  </RpgBadge>
                  <RpgBadge tone="mp">
                    <span>D20 · TABLETOP FOLIO</span>
                  </RpgBadge>
                </div>

                <h1 className="rpg-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-bold text-[var(--rpg-ink)]">
                  {isZh
                    ? "当沉钟在灰雾中第三度鸣响，提灯者将重燃烬谷。"
                    : "When the Sunken Bell Tolls Thrice, the Wardens Rekindle Ashvale."}
                </h1>

                <p className="rpg-serif mt-4 max-w-2xl text-base leading-relaxed text-[var(--rpg-ink-secondary)] sm:text-lg">
                  {isZh
                    ? "翻开黑曜橡木与古旧羊皮卷织就的冒险编年史。统筹小队红宝石生命、蓝宝石奥术与祖母绿历练进度，整备 4×4 遗物背包，在酒馆壁炉前掷出决定命运的二十面骰。"
                    : "Unfurl an illuminated campaign folio crafted in obsidian tavern oak and aged vellum. Balance ruby vitality, sapphire arcana, and emerald experience across your fellowship, equip 4x4 relics, and roll d20 fate checks by hearthlight."}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <RpgButton
                    variant="gold"
                    onClick={() =>
                      adjustVital(
                        0,
                        0,
                        45,
                        "已登记新远征契约：小队获得 +45 编年历练。",
                        "Expedition charter sealed: +45 Chronicle XP logged."
                      )
                    }
                  >
                    <RpgIcon icon={ScrollText} size="xs" />
                    <span>{isZh ? "立誓启程 (+45 XP)" : "Seal Charter (+45 XP)"}</span>
                    <RpgIcon icon={ArrowRight} size="xs" />
                  </RpgButton>
                  <RpgButton
                    variant="outline"
                    onClick={() =>
                      adjustVital(
                        companion.maxHp,
                        companion.maxMp,
                        0,
                        "全队于余烬酒馆壁炉旁休整完毕，HP 与 MP 恢复满盈。",
                        "Hearth rest complete: HP and MP fully restored."
                      )
                    }
                  >
                    <RpgIcon icon={Flame} size="xs" />
                    <span>{isZh ? "酒馆营火休整" : "Rest at Hearth"}</span>
                  </RpgButton>
                </div>
              </div>

              {/* Right Column: Live Companion Party Emblem & HP/MP/XP Preview */}
              <div className="min-w-0 lg:col-span-5">
                <RpgFrame variant="elevated" className="p-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rpg-border)] pb-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="rpg-frame-inset flex h-10 w-10 shrink-0 items-center justify-center text-[var(--rpg-gold-text)]">
                        <RpgIcon icon={companion.sigil} size="md" />
                      </div>
                      <div className="min-w-0">
                        <div className="rpg-display truncate text-base font-bold text-[var(--rpg-ink)]">
                          {isZh ? companion.name.zh : companion.name.en}
                        </div>
                        <div className="rpg-mono truncate text-[10px] tracking-[0.08em] uppercase text-[var(--rpg-gold-text)]">
                          LVL {companion.level} · {isZh ? companion.title.zh : companion.title.en}
                        </div>
                      </div>
                    </div>
                    <RpgBadge tone="muted">{companion.crestCode}</RpgBadge>
                  </div>

                  {/* Companion Switcher Tabs */}
                  <div className="mb-4">
                    <RpgTabs
                      value={activeId}
                      onChange={setActiveId}
                      options={PARTY_COMPANIONS.map((c) => ({
                        value: c.id,
                        label: isZh ? c.name.zh.split("·")[0] : c.name.en.split(" ")[0],
                      }))}
                    />
                  </div>

                  <p className="rpg-serif mb-4 text-xs leading-relaxed italic text-[var(--rpg-ink-secondary)]">
                    &ldquo;{isZh ? companion.oath.zh : companion.oath.en}&rdquo;
                  </p>

                  {/* Live HP / MP / XP Preview Meters */}
                  <div className="space-y-3">
                    <RpgMeter
                      kind="hp"
                      label={isZh ? "红宝石生命" : "Ruby Vitality"}
                      current={currentVitals.hp}
                      max={companion.maxHp}
                    />
                    <RpgMeter
                      kind="mp"
                      label={isZh ? "蓝宝石奥术" : "Sapphire Arcana"}
                      current={currentVitals.mp}
                      max={companion.maxMp}
                    />
                    <RpgMeter
                      kind="xp"
                      label={isZh ? "祖母绿历练" : "Emerald Chronicle"}
                      current={currentVitals.xp}
                      max={companion.maxXp}
                    />
                  </div>

                  {/* Quick Field Action Buttons */}
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--rpg-border)] pt-3.5">
                    <RpgButton
                      size="sm"
                      variant="ruby"
                      onClick={() =>
                        adjustVital(
                          18,
                          0,
                          0,
                          "饮下红宝石药瓶：回复 +18 生命值。",
                          "Drank Ruby Flask: restored +18 HP."
                        )
                      }
                    >
                      <RpgIcon icon={FlaskConical} size="xs" />
                      <span>{isZh ? "生命药瓶 +18" : "Ruby Flask +18"}</span>
                    </RpgButton>
                    <RpgButton
                      size="sm"
                      variant="sapphire"
                      onClick={() =>
                        adjustVital(
                          0,
                          -12,
                          35,
                          "施放提灯结界：消耗 12 MP，获得 +35 XP。",
                          "Cast Lantern Ward: -12 MP, +35 XP."
                        )
                      }
                    >
                      <RpgIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? "咏唱结界" : "Cast Ward"}</span>
                    </RpgButton>
                  </div>

                  {bannerNotice ? (
                    <div
                      role="status"
                      className="rpg-scroll-unfurl rpg-frame-inset mt-3 px-3 py-2 text-xs text-[var(--rpg-gold-text)]"
                    >
                      {bannerNotice}
                    </div>
                  ) : null}
                </RpgFrame>
              </div>
            </div>
          </RpgFrame>
        </section>

        {/* Party Status Emblem Banner Strip */}
        <section className="mb-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PARTY_COMPANIONS.map((member) => {
              const v = vitals[member.id];
              const isSelected = member.id === activeId;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActiveId(member.id)}
                  style={{
                    borderColor: isSelected ? "var(--rpg-gold)" : "var(--rpg-border-strong)",
                    backgroundColor: isSelected
                      ? "var(--rpg-bg-elevated)"
                      : "var(--rpg-bg-surface)",
                  }}
                  className="rpg-transition min-w-0 cursor-pointer rounded-[4px] border p-4 text-left hover:border-[var(--rpg-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpg-gold)]"
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex min-w-0 items-center gap-2">
                      <RpgIcon
                        icon={member.sigil}
                        size="sm"
                        className="text-[var(--rpg-gold-text)]"
                      />
                      <span className="rpg-display truncate text-sm font-bold text-[var(--rpg-ink)]">
                        {isZh ? member.name.zh : member.name.en}
                      </span>
                    </div>
                    <span className="rpg-mono text-[10px] font-semibold text-[var(--rpg-gold-text)]">
                      LVL {member.level}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <RpgMeter kind="hp" current={v.hp} max={member.maxHp} compact />
                    <RpgMeter kind="mp" current={v.mp} max={member.maxMp} compact />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Guild Chapters & Lore Codex Cards */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="rpg-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                {isZh ? "公会典籍 · 烬谷四卷" : "GUILD ARCHIVE · FOUR FOLIOS OF ASHVALE"}
              </span>
              <h2 className="rpg-display mt-1 text-2xl font-bold text-[var(--rpg-ink)] sm:text-3xl">
                {isZh ? "王国章节与行旅传闻" : "Realm Chapters & Lore Codex"}
              </h2>
            </div>
            <RpgBadge tone="muted">
              <RpgIcon icon={BookOpen} size="xs" />
              <span>{isZh ? "点击任意典籍展开勘注" : "SELECT ANY FOLIO FOR FIELD NOTES"}</span>
            </RpgBadge>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {LORE_CODEX.map((entry) => {
              const expanded = selectedCodexId === entry.id;
              return (
                <RpgFrame
                  key={entry.id}
                  variant={expanded ? "elevated" : "panel"}
                  ornate={expanded}
                  className="p-5"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rpg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--rpg-gold-text)]">
                        {entry.chapter}
                      </span>
                      <span className="rpg-mono inline-flex items-center gap-1 text-[10px] text-[var(--rpg-ink-muted)]">
                        <RpgIcon icon={MapPin} size="xs" />
                        <span>{isZh ? entry.region.zh : entry.region.en}</span>
                      </span>
                    </div>
                    <RpgBadge tone={entry.rarityTone}>
                      <span>{isZh ? entry.tag.zh : entry.tag.en}</span>
                    </RpgBadge>
                  </div>

                  <h3 className="rpg-display text-lg font-bold text-[var(--rpg-ink)]">
                    {isZh ? entry.title.zh : entry.title.en}
                  </h3>
                  <p className="rpg-serif mt-2 text-sm leading-relaxed text-[var(--rpg-ink-secondary)]">
                    {isZh ? entry.summary.zh : entry.summary.en}
                  </p>

                  {expanded ? (
                    <div className="rpg-scroll-unfurl rpg-frame-inset mt-4 flex items-start gap-2.5 p-3 text-xs leading-relaxed text-[var(--rpg-ink)]">
                      <RpgIcon
                        icon={Shield}
                        size="sm"
                        className="mt-0.5 text-[var(--rpg-gold-text)]"
                      />
                      <span className="rpg-serif">{isZh ? entry.note.zh : entry.note.en}</span>
                    </div>
                  ) : null}

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--rpg-border-faint)] pt-3">
                    <span className="rpg-mono text-[10px] uppercase text-[var(--rpg-ink-muted)]">
                      {expanded
                        ? isZh
                          ? "已展开公会批注"
                          : "MARGIN NOTE OPEN"
                        : isZh
                          ? "封印残卷"
                          : "SEALED ENTRY"}
                    </span>
                    <RpgButton
                      size="sm"
                      variant={expanded ? "gold" : "outline"}
                      onClick={() => setSelectedCodexId(entry.id)}
                    >
                      <RpgIcon icon={BookOpen} size="xs" />
                      <span>
                        {expanded
                          ? isZh
                            ? "正在研读"
                            : "Reading Folio"
                          : isZh
                            ? "展卷勘读"
                            : "Unseal Folio"}
                      </span>
                    </RpgButton>
                  </div>
                </RpgFrame>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
