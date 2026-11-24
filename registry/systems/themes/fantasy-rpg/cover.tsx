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
        background:
          "radial-gradient(circle at 50% 34%, rgba(201,162,75,0.16) 0%, transparent 62%), linear-gradient(160deg, #1d1610 0%, #17120e 58%, #100c09 100%)",
        color: "#f3e7ce",
      }}
      className={`${shellClass} ring-1 ring-[#c9a24b]/35 ring-inset`}
    >
      {/* Top catalog strip */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#e0ba63]">{catalogNo}</span>
        <span className="tracking-[0.12em] text-[#b7a482]">ERA IV · D20</span>
      </div>

      {/* Ornate double-bevel tarnished gold chronicle frame */}
      <div className="my-auto py-1">
        <div
          style={{
            borderColor: "#c9a24b",
            backgroundColor: "#241c15",
            boxShadow:
              "inset 0 0 0 2px #120d0a, inset 0 0 0 3px #755b38, 0 8px 18px -8px rgba(0,0,0,0.75)",
          }}
          className="relative rounded-[4px] border px-3.5 py-3"
        >
          {/* Four corner filigree diamonds */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 left-1.5 h-1.5 w-1.5 rotate-45 bg-[#e0ba63]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 right-1.5 h-1.5 w-1.5 rotate-45 bg-[#e0ba63]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rotate-45 bg-[#e0ba63]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rotate-45 bg-[#e0ba63]"
          />

          {/* Realm title & heraldic crest */}
          <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#4a3929] pb-2">
            <div className="min-w-0">
              <div
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                className="truncate text-[17px] leading-tight font-bold tracking-[0.08em] text-[#f3e7ce]"
              >
                Ashvale
              </div>
              <div className="font-mono text-[8px] tracking-[0.16em] text-[#e0ba63]">
                CHRONICLE SCROLL
              </div>
            </div>
            <svg
              viewBox="0 0 28 28"
              fill="none"
              className="h-7 w-7 shrink-0 text-[#c9a24b]"
              aria-hidden="true"
            >
              <polygon
                points="14,2 24,8 24,20 14,26 4,20 4,8"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <polygon
                points="14,6.5 20,14 14,21.5 8,14"
                stroke="#f3e7ce"
                strokeWidth="1.1"
                opacity="0.88"
              />
              <circle cx="14" cy="14" r="2.1" fill="#e0ba63" />
            </svg>
          </div>

          {/* Mini ornate Ruby HP / Sapphire MP / Emerald XP bars */}
          <div className="space-y-1.5 font-mono text-[8.5px]">
            <div>
              <div className="mb-0.5 flex items-center justify-between text-[#ff8787]">
                <span>HP · VITALITY</span>
                <span>88/100</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-[2px] border border-[#4a3929] bg-[#0e0a07] p-[1px]">
                <div
                  style={{
                    width: "88%",
                    background: "linear-gradient(90deg, #8e1c1c 0%, #c92a2a 65%, #e04545 100%)",
                  }}
                  className="h-full rounded-[1px]"
                />
              </div>
            </div>

            <div>
              <div className="mb-0.5 flex items-center justify-between text-[#7db4ff]">
                <span>MP · ARCANA</span>
                <span>52/60</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-[2px] border border-[#4a3929] bg-[#0e0a07] p-[1px]">
                <div
                  style={{
                    width: "86%",
                    background: "linear-gradient(90deg, #1d4278 0%, #2b5ea8 65%, #467fd0 100%)",
                  }}
                  className="h-full rounded-[1px]"
                />
              </div>
            </div>

            <div>
              <div className="mb-0.5 flex items-center justify-between text-[#66d98c]">
                <span>XP · CHRONICLE</span>
                <span>410/500</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-[2px] border border-[#4a3929] bg-[#0e0a07] p-[1px]">
                <div
                  style={{
                    width: "82%",
                    background: "linear-gradient(90deg, #1b5c34 0%, #2b8a4e 65%, #3ea865 100%)",
                  }}
                  className="h-full rounded-[1px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom palette & movement signature */}
      <div className="flex items-center justify-between border-t border-[#c9a24b]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#e0ba63]">
        <span>OAK · VELLUM</span>
        <span>#C9A24B</span>
      </div>
    </div>
  );
}
