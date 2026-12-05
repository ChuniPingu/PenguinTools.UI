import type { ReactNode } from "react";
import { AlertTriangleIcon, CircleAlertIcon, InfoIcon, LightbulbIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type DocCalloutType = "info" | "tip" | "warn" | "error";

const CALLOUT_STYLES: Record<
  DocCalloutType,
  {
    border: string;
    bg: string;
    iconColor: string;
    Icon: typeof InfoIcon;
  }
> = {
  info: {
    border: "border-l-[var(--diagnostic-blue)]/70",
    bg: "bg-muted/45",
    iconColor: "text-[var(--diagnostic-blue)]",
    Icon: InfoIcon,
  },
  tip: {
    border: "border-l-brand-indicator",
    bg: "bg-brand-subtle/45",
    iconColor: "text-brand-indicator",
    Icon: LightbulbIcon,
  },
  warn: {
    border: "border-l-[var(--diagnostic-yellow)]/80",
    bg: "bg-[var(--diagnostic-yellow)]/8",
    iconColor: "text-[var(--diagnostic-yellow)]",
    Icon: AlertTriangleIcon,
  },
  error: {
    border: "border-l-[var(--diagnostic-red)]/80",
    bg: "bg-[var(--diagnostic-red)]/8",
    iconColor: "text-[var(--diagnostic-red)]",
    Icon: CircleAlertIcon,
  },
};

export function DocCallout({
  type = "info",
  title,
  children,
  className,
}: Readonly<{
  type?: DocCalloutType;
  title?: string;
  children: ReactNode;
  className?: string;
}>) {
  const { border, bg, iconColor, Icon } = CALLOUT_STYLES[type];

  return (
    <aside
      className={cn(
        "my-4 flex gap-3 border-l-2 px-4 py-3 text-[13.5px] leading-relaxed",
        border,
        bg,
        className,
      )}
    >
      <Icon
        data-not-typeset
        className={cn("mt-0.5 size-4 shrink-0", iconColor)}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1 space-y-1">
        {title ? (
          <div data-not-typeset className="font-medium text-foreground">
            {title}
          </div>
        ) : null}
        <div className="text-muted-foreground [&>:first-child]:mt-0">{children}</div>
      </div>
    </aside>
  );
}
