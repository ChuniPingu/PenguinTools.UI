import { useState, type ReactNode } from "react";
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export function DocFiles({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return (
    <div
      data-not-typeset
      className={cn(
        "my-4 overflow-x-auto border border-border bg-card p-2 font-mono text-xs text-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DocFolder({
  name,
  comment,
  defaultOpen = true,
  children,
}: Readonly<{
  name: string;
  comment?: string;
  defaultOpen?: boolean;
  children?: ReactNode;
}>) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="flex w-full min-w-0 items-center gap-1.5 px-2 py-1 text-left transition-colors hover:bg-muted/70">
        <ChevronRightIcon
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-90",
          )}
          aria-hidden="true"
        />
        {open ? (
          <FolderOpenIcon className="size-3.5 shrink-0 text-link" aria-hidden="true" />
        ) : (
          <FolderIcon className="size-3.5 shrink-0 text-link" aria-hidden="true" />
        )}
        <span className="shrink-0 font-medium">{name}</span>
        {comment ? (
          <span className="ml-2 min-w-0 truncate font-sans text-[11px] text-muted-foreground">
            {comment}
          </span>
        ) : null}
      </CollapsibleTrigger>
      <CollapsibleContent className="ml-4 border-l border-border pl-2">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

export function DocFile({
  name,
  comment,
}: Readonly<{
  name: string;
  comment?: string;
}>) {
  return (
    <div className="flex min-w-0 items-center gap-1.5 px-2 py-1 pl-7">
      <FileIcon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="shrink-0">{name}</span>
      {comment ? (
        <span className="ml-2 min-w-0 truncate font-sans text-[11px] text-muted-foreground">
          {comment}
        </span>
      ) : null}
    </div>
  );
}
