export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        backgroundImage:
          "radial-gradient(62% 52% at 14% 12%, rgba(51, 112, 255, 0.1), transparent 72%), radial-gradient(52% 44% at 90% 16%, rgba(0, 214, 185, 0.11), transparent 70%)",
        color: "#1f2329",
      }}
      className={`${shellClass} ring-1 ring-[#dee0e3] ring-inset`}
    >
      {/* Top catalog bar & Universe Design indicator */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#646a73]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#bacefd] bg-[#eef3ff] px-2 py-0.5 text-[9px] font-medium text-[#245bdb]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00d6b9]" />
          <span>UNIVERSE</span>
        </span>
      </div>

      {/* Center: Feishu brand header + compact crisp Bitable / Docs micro-workspace */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2">
            {/* Clean geometric FeishuWingMark folded pennant */}
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
              <path d="M4 6.5L13.5 3.5L11.2 12.2L4 9.8V6.5Z" fill="#00d6b9" />
              <path d="M11.2 12.2L20 7.5L15.4 19.5L8.2 16.4L11.2 12.2Z" fill="#3370ff" />
              <path d="M8.2 16.4L11.2 12.2L15.4 14.2L8.2 16.4Z" fill="#1456f0" />
            </svg>
            <span
              style={{ fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", sans-serif' }}
              className="text-[13px] font-semibold tracking-[-0.015em] text-[#1f2329]"
            >
              飞书 · 多维表格
            </span>
          </div>
          <div className="flex items-center gap-1 rounded-[6px] bg-[#f2f3f5] p-0.5 text-[9px] font-medium">
            <span className="rounded-[4px] bg-[#ffffff] px-1.5 py-0.5 text-[#245bdb] shadow-[0_1px_2px_rgba(31,35,41,0.06)]">
              表格
            </span>
            <span className="px-1.5 py-0.5 text-[#646a73]">看板</span>
            <span className="px-1.5 py-0.5 text-[#646a73]">甘特</span>
          </div>
        </div>

        {/* Crisp 8px Bitable rows + soft status tags + inline comment strip */}
        <div className="overflow-hidden rounded-[8px] border border-[#dee0e3] bg-[#ffffff] shadow-[0_4px_14px_rgba(31,35,41,0.06)]">
          <div className="grid grid-cols-[1fr_auto] items-center gap-2 border-b border-[#dee0e3] bg-[#f8f9fa] px-2.5 py-1.5 text-[9px] font-medium text-[#646a73]">
            <span>Q4 核心协同事项</span>
            <span>进展状态</span>
          </div>
          <div className="divide-y divide-[#dee0e3]/70 text-[10px]">
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
              <span className="truncate font-medium text-[#1f2329]">云文档批注实时同步</span>
              <span className="shrink-0 rounded-[4px] bg-[#e8f9e6] px-1.5 py-0.5 text-[9px] font-medium text-[#1f7a17]">
                已上线
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 bg-[#f8f9fa]/60 px-2.5 py-1.5">
              <span className="truncate text-[#1f2329]">
                <span className="rounded-[2px] border-b-2 border-[#f5b82e] bg-[#fff5d6] px-0.5">
                  智能伙伴
                </span>{" "}
                会议纪要联动
              </span>
              <span className="shrink-0 rounded-[4px] bg-[#eef3ff] px-1.5 py-0.5 text-[9px] font-medium text-[#245bdb]">
                进行中
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
              <span className="truncate text-[#51565d]">企业 SSO 目录权限审计</span>
              <span className="shrink-0 rounded-[4px] bg-[#f2ebfe] px-1.5 py-0.5 text-[9px] font-medium text-[#5e24c7]">
                待评审
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#dee0e3] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#646a73]">
        <span>DOCS · BITABLE</span>
        <span className="text-[#3370ff]">#3370FF</span>
      </div>
    </div>
  );
}
