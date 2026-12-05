import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const sizeClassName = {
  mini: "h-auto min-w-8 px-1 py-0 text-xs/4 font-semibold tabular-nums",
  chip: "flex h-auto max-w-full min-w-0 items-center justify-center px-1.5 py-0 text-xs/4 font-semibold tabular-nums",
} as const;

// Uses the PenguinTools difficulty IDs.
const appearanceByDifficulty: Partial<
  Record<number, { color: string; badgeStyle?: "ultima" | "worlds-end" }>
> = {
  0: { color: "var(--difficulty-basic)" },
  1: { color: "var(--difficulty-advanced)" },
  2: { color: "var(--difficulty-expert)" },
  3: { color: "var(--difficulty-master)" },
  4: { color: "var(--difficulty-ultima)", badgeStyle: "ultima" },
  5: { color: "var(--difficulty-worlds-end)", badgeStyle: "worlds-end" },
};

type DifficultyBadgeSize = keyof typeof sizeClassName;

type DifficultyBadgeProps = Omit<ComponentProps<typeof Badge>, "children" | "style" | "variant"> & {
  difficulty: number;
  size: DifficultyBadgeSize;
  children: ReactNode;
  style?: CSSProperties;
};

export function DifficultyBadge({
  difficulty,
  size,
  className,
  style,
  children,
  ...props
}: DifficultyBadgeProps) {
  const appearance = appearanceByDifficulty[difficulty];
  const difficultyStyle: CSSProperties & { "--difficulty-color": string } = {
    "--difficulty-color": appearance?.color ?? "var(--muted-foreground)",
    ...style,
  };

  return (
    <Badge
      className={cn("difficulty-badge", sizeClassName[size], className)}
      data-difficulty-style={appearance?.badgeStyle}
      style={difficultyStyle}
      {...props}
    >
      <span className="difficulty-badge-label min-w-0 truncate">{children}</span>
    </Badge>
  );
}
