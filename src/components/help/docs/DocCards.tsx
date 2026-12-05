import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightIcon, ChevronRightIcon } from "lucide-react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { isTauriRuntime } from "@/lib/tauri-cli";
import { cn } from "@/lib/utils";

export function DocCards({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return (
    <div data-not-typeset className={cn("my-4 grid gap-3 sm:grid-cols-2", className)}>
      {children}
    </div>
  );
}

export function DocCard({
  title,
  description,
  href,
}: Readonly<{
  title: string;
  description: string;
  href: string;
}>) {
  const isExternal = /^https?:\/\//i.test(href);
  const cardClasses =
    "group flex items-start justify-between gap-3 border border-border bg-card px-4 py-3 text-left transition-colors hover:border-foreground/30 hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  const content = (
    <>
      <div className="min-w-0 space-y-1">
        <div className="text-sm font-medium text-foreground">{title}</div>
        <div className="text-xs/relaxed text-muted-foreground">{description}</div>
      </div>
      {isExternal ? (
        <ArrowUpRightIcon
          className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
          aria-hidden="true"
        />
      ) : (
        <ChevronRightIcon
          className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClasses}
        onClick={(event) => {
          if (!isTauriRuntime()) return;
          event.preventDefault();
          void openUrl(href);
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={href} className={cardClasses}>
      {content}
    </Link>
  );
}
