import { useTranslation } from "react-i18next";

export function TilOverlapDiagram() {
  const { t } = useTranslation();

  return (
    <figure data-not-typeset className="my-5 space-y-2">
      <div className="grid gap-3 md:grid-cols-3">
        <div className="flex flex-col border border-border bg-card p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">
              {t("ui.help.diagrams.tilOverlap.partial.title")}
            </span>
            <span className="border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              {t("ui.help.diagrams.tilOverlap.partial.badge")}
            </span>
          </div>
          <svg
            viewBox="0 0 220 120"
            role="img"
            aria-label={t("ui.help.diagrams.tilOverlap.partial.ariaLabel")}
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
              {t("ui.help.diagrams.tilOverlap.partial.footer")}
            </text>
          </svg>
        </div>

        <div className="flex flex-col border border-border bg-card p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">
              {t("ui.help.diagrams.tilOverlap.nested.title")}
            </span>
            <span className="border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              {t("ui.help.diagrams.tilOverlap.nested.badge")}
            </span>
          </div>
          <svg
            viewBox="0 0 220 120"
            role="img"
            aria-label={t("ui.help.diagrams.tilOverlap.nested.ariaLabel")}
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
              {t("ui.help.diagrams.tilOverlap.nested.outer")}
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
              {t("ui.help.diagrams.tilOverlap.nested.inner")}
            </text>
            <text x="110" y="104" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">
              {t("ui.help.diagrams.tilOverlap.nested.footer")}
            </text>
          </svg>
        </div>

        <div className="flex flex-col border border-border bg-card p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">
              {t("ui.help.diagrams.tilOverlap.exact.title")}
            </span>
            <span className="border border-destructive/30 bg-destructive/10 px-1.5 py-0.5 text-[11px] font-medium text-[var(--diagnostic-red)]">
              {t("ui.help.diagrams.tilOverlap.exact.badge")}
            </span>
          </div>
          <svg
            viewBox="0 0 220 120"
            role="img"
            aria-label={t("ui.help.diagrams.tilOverlap.exact.ariaLabel")}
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
              {t("ui.help.diagrams.tilOverlap.exact.conflict")}
            </text>
            <text x="110" y="104" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">
              {t("ui.help.diagrams.tilOverlap.exact.footer")}
            </text>
          </svg>
        </div>
      </div>
      <figcaption className="text-center text-xs text-muted-foreground">
        {t("ui.help.diagrams.tilOverlap.caption")}
      </figcaption>
    </figure>
  );
}
