import {
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

function extractLanguage(node: ReactNode): string | null {
  if (!isValidElement<{ className?: string }>(node)) return null;
  const className = node.props.className ?? "";
  const match = /language-([^\s]+)/.exec(className);
  if (!match) return null;
  const lang = match[1]?.toLowerCase();
  if (!lang || lang === "text" || lang === "txt" || lang === "plain") return null;
  return lang;
}

export function DocCodeBlock({
  children,
  className,
  title,
  ...props
}: ComponentProps<"pre"> & { title?: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const text = extractText(children).replace(/\n$/, "");
  const language = extractLanguage(children);
  const headerLabel = title ?? language;

  useEffect(
    () => () => {
      if (timerRef.current != null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current != null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (!headerLabel) {
    return (
      <div
        data-not-typeset
        className="group relative my-3 overflow-hidden bg-muted/60 border border-border/60"
      >
        <pre
          className={cn(
            "overflow-x-auto py-2.5 pr-12 pl-3.5 font-mono text-xs leading-relaxed text-foreground",
            className,
          )}
          {...props}
        >
          {children}
        </pre>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute top-1.5 right-1.5 size-7 text-muted-foreground opacity-65 transition-opacity hover:bg-background/80 hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100"
          onClick={() => void handleCopy()}
          aria-label={copied ? t("ui.help.page.copied") : t("ui.help.page.copyCode")}
        >
          {copied ? (
            <CheckIcon className="size-3.5" aria-hidden="true" />
          ) : (
            <CopyIcon className="size-3.5" aria-hidden="true" />
          )}
        </Button>
      </div>
    );
  }

  return (
    <div data-not-typeset className="my-3.5 overflow-hidden border border-border/70 bg-muted/50">
      <div className="flex min-h-7 items-center justify-between gap-2 border-b border-border/60 bg-muted/65 px-3 py-0.5">
        <span className="truncate font-mono text-[11px] text-muted-foreground">{headerLabel}</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-6 gap-1 px-2 text-[11px] text-muted-foreground hover:text-foreground"
          onClick={() => void handleCopy()}
          aria-label={copied ? t("ui.help.page.copied") : t("ui.help.page.copyCode")}
        >
          {copied ? (
            <>
              <CheckIcon className="size-3" aria-hidden="true" />
              <span>{t("ui.help.page.copied")}</span>
            </>
          ) : (
            <>
              <CopyIcon className="size-3" aria-hidden="true" />
              <span>{t("ui.help.page.copyCode")}</span>
            </>
          )}
        </Button>
      </div>
      <pre
        className={cn(
          "overflow-x-auto px-3.5 py-2.5 font-mono text-xs leading-relaxed text-foreground",
          className,
        )}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
