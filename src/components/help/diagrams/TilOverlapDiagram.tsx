export function TilOverlapDiagram() {
  return (
    <figure data-not-typeset className="my-5 space-y-2">
      <div className="grid gap-3 md:grid-cols-3">
        <div className="flex flex-col border border-border bg-card p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">1. 部分重叠</span>
            <span className="border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              直接支持
            </span>
          </div>
          <svg
            viewBox="0 0 220 120"
            role="img"
            aria-label="部分重叠示意图"
            className="h-auto w-full"
          >
            <rect
              x="8"
              y="8"
              width="204"
              height="104"
              fill="var(--muted)"
              fillOpacity="0.45"
              stroke="var(--border)"
            />
            {[42, 76, 110, 144, 178].map((x) => (
              <line
                key={x}
                x1={x}
                y1="8"
                x2={x}
                y2="112"
                stroke="var(--border)"
                strokeDasharray="2 3"
              />
            ))}
            <line
              x1="8"
              y1="62"
              x2="212"
              y2="62"
              stroke="var(--muted-foreground)"
              strokeOpacity="0.3"
            />
            <rect
              x="22"
              y="40"
              width="98"
              height="20"
              fill="var(--diagnostic-blue)"
              fillOpacity="0.22"
              stroke="var(--diagnostic-blue)"
              strokeWidth="1.5"
            />
            <text
              x="71"
              y="54"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="var(--foreground)"
            >
              A (TIL 1)
            </text>
            <rect
              x="92"
              y="66"
              width="104"
              height="20"
              fill="var(--primary)"
              fillOpacity="0.3"
              stroke="var(--diagnostic-yellow)"
              strokeWidth="1.5"
            />
            <text
              x="144"
              y="80"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="var(--foreground)"
            >
              B (TIL 2)
            </text>
            <text x="110" y="104" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">
              SLA 按音符位置生成，互不影响
            </text>
          </svg>
        </div>

        <div className="flex flex-col border border-border bg-card p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">2. 内部嵌套重叠</span>
            <span className="border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              自动处理
            </span>
          </div>
          <svg
            viewBox="0 0 220 120"
            role="img"
            aria-label="内部嵌套重叠示意图"
            className="h-auto w-full"
          >
            <rect
              x="8"
              y="8"
              width="204"
              height="104"
              fill="var(--muted)"
              fillOpacity="0.45"
              stroke="var(--border)"
            />
            {[42, 76, 110, 144, 178].map((x) => (
              <line
                key={x}
                x1={x}
                y1="8"
                x2={x}
                y2="112"
                stroke="var(--border)"
                strokeDasharray="2 3"
              />
            ))}
            <rect
              x="22"
              y="34"
              width="176"
              height="44"
              fill="var(--primary)"
              fillOpacity="0.22"
              stroke="var(--diagnostic-yellow)"
              strokeWidth="1.5"
            />
            <text
              x="110"
              y="48"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="var(--foreground)"
            >
              外层 A (TIL 2)
            </text>
            <rect
              x="60"
              y="54"
              width="100"
              height="19"
              fill="var(--diagnostic-blue)"
              fillOpacity="0.28"
              stroke="var(--diagnostic-blue)"
              strokeWidth="1.5"
            />
            <text
              x="110"
              y="67"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="var(--foreground)"
            >
              内层 B: TIL 1 → TIL 3
            </text>
            <text x="110" y="104" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">
              自动分配到更高 TIL，保持各自流速
            </text>
          </svg>
        </div>

        <div className="flex flex-col border border-border bg-card p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">3. 完全重叠冲突</span>
            <span className="border border-destructive/30 bg-destructive/10 px-1.5 py-0.5 text-[11px] font-medium text-[var(--diagnostic-red)]">
              需错开 ≥ 1/384
            </span>
          </div>
          <svg
            viewBox="0 0 220 120"
            role="img"
            aria-label="完全重叠冲突示意图"
            className="h-auto w-full"
          >
            <rect
              x="8"
              y="8"
              width="204"
              height="104"
              fill="var(--muted)"
              fillOpacity="0.45"
              stroke="var(--border)"
            />
            {[42, 76, 110, 144, 178].map((x) => (
              <line
                key={x}
                x1={x}
                y1="8"
                x2={x}
                y2="112"
                stroke="var(--border)"
                strokeDasharray="2 3"
              />
            ))}
            <rect
              x="44"
              y="44"
              width="132"
              height="28"
              fill="var(--diagnostic-red)"
              fillOpacity="0.18"
              stroke="var(--diagnostic-red)"
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
            <text
              x="110"
              y="57"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="var(--foreground)"
            >
              A (TIL 1) + B (TIL 2)
            </text>
            <text x="110" y="69" textAnchor="middle" fontSize="9.5" fill="var(--diagnostic-red)">
              同时间 · 同轨道 · 同宽度
            </text>
            <text x="110" y="104" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">
              时间错开 1 个 C2S tick (1/384) 即可解开
            </text>
          </svg>
        </div>
      </div>
      <figcaption className="text-center text-xs text-muted-foreground">
        同一时刻下三种 TIL 重叠场景在企鹅工具箱中的转换行为对比
      </figcaption>
    </figure>
  );
}
