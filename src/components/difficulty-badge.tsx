import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const sizeClassName = {
  mini: "h-auto min-w-8 px-1 py-0 text-xs/4 font-semibold tabular-nums",
  chip: "flex h-auto max-w-full min-w-0 items-center justify-center px-1.5 py-0 text-xs/4 font-semibold tabular-nums",
} as const;

// Uses the PenguinTools difficulty IDs.
const colorByDifficulty: Partial<Record<number, string>> = {
  0: "var(--difficulty-basic)",
  1: "var(--difficulty-advanced)",
  2: "var(--difficulty-expert)",
  3: "var(--difficulty-master)",
  4: "var(--difficulty-ultima)",
  5: "var(--difficulty-worlds-end)",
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
  const difficultyStyle: CSSProperties & { "--difficulty-color": string } = {
    "--difficulty-color": colorByDifficulty[difficulty] ?? "var(--muted-foreground)",
    ...style,
  };

  return (
    <Badge
      className={cn("difficulty-badge", sizeClassName[size], className)}
      style={difficultyStyle}
      {...props}
    >
      {children}
    </Badge>
  );
}
