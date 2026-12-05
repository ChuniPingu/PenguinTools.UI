import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function DocSteps({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return (
    <div className={cn("doc-steps my-5 ml-3 space-y-6 border-l border-border pl-6", className)}>
      {children}
    </div>
  );
}

export function DocStep({
  title,
  children,
}: Readonly<{
  title?: string;
  children: ReactNode;
}>) {
  return (
    <div className="doc-step relative min-w-0">
      <span
        data-not-typeset
        aria-hidden="true"
        className="doc-step-marker absolute top-0.5 -left-[2.125rem] flex size-6 items-center justify-center border border-border bg-background font-mono text-xs font-semibold text-foreground"
      />
      {title ? (
        <h3 data-not-typeset className="mb-2 text-sm font-semibold text-foreground">
          {title}
        </h3>
      ) : null}
      <div className="min-w-0 [&>:first-child]:mt-0">{children}</div>
    </div>
  );
}
