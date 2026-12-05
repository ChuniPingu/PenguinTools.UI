import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeftIcon, ArrowRightIcon, BookOpenIcon, ListIcon, PanelLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { HelpMdxArticle } from "@/components/help/docs/DocComponents";
import {
  DEFAULT_HELP_TOPIC,
  getHelpDoc,
  helpPagePath,
  isHelpTopic,
  type HelpDocEntry,
  type HelpTocItem,
  type HelpTopicId,
} from "@/lib/help-docs";
import { cn } from "@/lib/utils";

function HelpChapterNav({
  docs,
  activeId,
  activeHeadingId,
  onSelectHeading,
  onNavigate,
}: Readonly<{
  docs: readonly HelpDocEntry[];
  activeId: HelpTopicId;
  activeHeadingId: string | null;
  onSelectHeading: (id: string) => void;
  onNavigate?: () => void;
}>) {
  const { t } = useTranslation();

  return (
    <nav aria-label={t("ui.help.page.chaptersAriaLabel")} className="space-y-1 p-3 select-none">
      <div className="px-2 pb-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
        {t("ui.help.page.chapters")}
      </div>
      {docs.map((item) => {
        const isActive = item.id === activeId;
        const h2Items = item.toc.filter((entry) => entry.depth === 2);

        return (
          <div key={item.id} className="space-y-0.5">
            <Link
              to={helpPagePath(item.id)}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-2 border-l-2 px-2.5 py-1.5 text-xs transition-colors",
                isActive
                  ? "border-brand-indicator bg-brand-subtle font-medium text-foreground"
                  : "border-transparent text-muted-foreground hover:bg-muted/45 hover:text-foreground",
              )}
            >
              <span className="truncate">{item.shortTitle}</span>
            </Link>

            {isActive && h2Items.length > 0 ? (
              <div className="ml-3 space-y-0.5 border-l border-border/70 py-0.5 pl-2.5 @5xl:hidden">
                {h2Items.map((heading) => (
                  <button
                    key={heading.id}
                    type="button"
                    onClick={() => {
                      onSelectHeading(heading.id);
                      onNavigate?.();
                    }}
                    className={cn(
                      "block w-full truncate py-1 text-left text-[11px] transition-colors",
                      activeHeadingId === heading.id
                        ? "font-medium text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {heading.value}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}

function HelpOnThisPage({
  toc,
  activeHeadingId,
  onSelectHeading,
}: Readonly<{
  toc: readonly HelpTocItem[];
  activeHeadingId: string | null;
  onSelectHeading: (id: string) => void;
}>) {
  const { t } = useTranslation();
  if (toc.length === 0) return null;

  return (
    <aside
      aria-label={t("ui.help.page.onThisPage")}
      className="no-scrollbar sticky top-0 hidden max-h-[calc(100dvh-5rem)] w-48 shrink-0 flex-col overflow-y-auto bg-background pr-2 @5xl:flex"
    >
      <div className="flex items-center gap-1.5 px-4 pt-7 pb-2 text-[11px] font-medium text-muted-foreground select-none">
        <ListIcon className="size-3.5" aria-hidden="true" />
        <span>{t("ui.help.page.onThisPage")}</span>
      </div>
      <nav className="px-4 pb-6">
        <ul className="space-y-1 border-l border-border/70">
          {toc.map((item) => {
            const isActive = activeHeadingId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectHeading(item.id)}
                  className={cn(
                    "-ml-px block w-full border-l-2 py-1 pr-2 text-left text-xs leading-snug transition-colors",
                    item.depth >= 3 ? "pl-4" : "pl-2.5",
                    isActive
                      ? "border-brand-indicator font-medium text-foreground"
                      : "border-transparent text-muted-foreground/85 hover:border-foreground/25 hover:text-foreground",
                  )}
                >
                  {item.value}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

function safeDecodeHash(hash: string): string {
  if (!hash) return "";
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export function HelpPage() {
  const { topic } = useParams<{ topic: string }>();

  if (!isHelpTopic(topic)) {
    return <Navigate to={helpPagePath(DEFAULT_HELP_TOPIC)} replace />;
  }

  return <HelpPageContent topic={topic} />;
}

function HelpPageContent({ topic }: Readonly<{ topic: HelpTopicId }>) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { doc, previous, next, docs } = getHelpDoc(topic, i18n.language);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState<string | null>(doc.toc[0]?.id ?? null);

  const scrollToHeading = useCallback((id: string) => {
    const viewport = viewportRef.current;
    const element = document.getElementById(id);
    if (!element) return;

    if (viewport) {
      const viewportRect = viewport.getBoundingClientRect();
      const targetRect = element.getBoundingClientRect();
      const nextTop = viewport.scrollTop + (targetRect.top - viewportRect.top) - 20;
      viewport.scrollTo({ top: Math.max(0, nextTop), behavior: "smooth" });
    } else {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    setActiveHeadingId(id);
    window.history.replaceState(null, "", `#${encodeURIComponent(id)}`);
  }, []);

  useEffect(() => {
    const hash = safeDecodeHash(location.hash);
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        const element = document.getElementById(hash);
        const viewport = viewportRef.current;
        if (element && viewport) {
          const viewportRect = viewport.getBoundingClientRect();
          const targetRect = element.getBoundingClientRect();
          viewport.scrollTo({
            top: Math.max(0, viewport.scrollTop + (targetRect.top - viewportRect.top) - 20),
          });
          setActiveHeadingId(hash);
        } else if (element) {
          element.scrollIntoView({ block: "start" });
          setActiveHeadingId(hash);
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    viewportRef.current?.scrollTo({ top: 0 });
    setActiveHeadingId(doc.toc[0]?.id ?? null);
  }, [doc.id, doc.toc, location.hash]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || doc.toc.length === 0) return;

    const handleScroll = () => {
      const viewportTop = viewport.getBoundingClientRect().top;
      let currentId = doc.toc[0]?.id ?? null;

      for (const item of doc.toc) {
        const element = document.getElementById(item.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top - viewportTop <= 64) {
          currentId = item.id;
        } else {
          break;
        }
      }

      setActiveHeadingId(currentId);
    };

    viewport.addEventListener("scroll", handleScroll, { passive: true });
    return () => viewport.removeEventListener("scroll", handleScroll);
  }, [doc.id, doc.toc]);

  return (
    <div className="@container flex h-full min-h-0 min-w-0 flex-col">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b bg-muted/35 px-4 py-2 @3xl:hidden">
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetTrigger
            render={
              <Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs">
                <PanelLeftIcon className="size-3.5" aria-hidden="true" />
                <span>{t("ui.help.page.chapters")}</span>
              </Button>
            }
          />
          <SheetContent side="left" className="w-72 p-0">
            <SheetHeader className="border-b px-4 py-3">
              <SheetTitle className="flex items-center gap-2 text-sm">
                <BookOpenIcon className="size-4" aria-hidden="true" />
                {t("ui.nav.pages.help")}
              </SheetTitle>
              <SheetDescription className="sr-only">
                {t("ui.help.page.chaptersAriaLabel")}
              </SheetDescription>
            </SheetHeader>
            <ScrollArea className="min-h-0 flex-1" contentClassName="w-full min-w-0!">
              <HelpChapterNav
                docs={docs}
                activeId={doc.id}
                activeHeadingId={activeHeadingId}
                onSelectHeading={scrollToHeading}
                onNavigate={() => setMobileNavOpen(false)}
              />
            </ScrollArea>
          </SheetContent>
        </Sheet>
        <span className="truncate text-xs font-medium text-muted-foreground">{doc.shortTitle}</span>
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
        <aside className="hidden w-48 shrink-0 flex-col border-r border-border/70 bg-muted/15 @3xl:flex">
          <ScrollArea className="min-h-0 flex-1" contentClassName="w-full min-w-0!">
            <HelpChapterNav
              docs={docs}
              activeId={doc.id}
              activeHeadingId={activeHeadingId}
              onSelectHeading={scrollToHeading}
            />
          </ScrollArea>
        </aside>

        <ScrollArea
          viewportRef={viewportRef}
          className="min-h-0 min-w-0 flex-1"
          contentClassName="w-full min-w-0!"
        >
          <div className="flex w-full min-w-0 items-start">
            <div className="min-w-0 flex-1">
              <main className="mx-auto w-full max-w-[56rem] px-5 py-7 @md:px-8 @2xl:px-12 @2xl:py-8">
                <header className="mb-7 border-b border-border/70 pb-5">
                  <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                    {doc.title}
                  </h1>
                  {doc.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {doc.description}
                    </p>
                  ) : null}
                </header>

                <article className="typeset typeset-docs min-w-0">
                  <HelpMdxArticle Component={doc.Component} />
                </article>

                <nav
                  aria-label={t("ui.help.page.paginationAriaLabel")}
                  className="mt-10 grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
                >
                  {previous ? (
                    <Link
                      to={helpPagePath(previous.id)}
                      className="group flex min-w-0 flex-col gap-1 border border-border bg-card px-4 py-3 text-left transition-colors hover:border-foreground/30 hover:bg-muted/40"
                    >
                      <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <ArrowLeftIcon className="size-3 transition-transform group-hover:-translate-x-0.5" />
                        {t("ui.help.page.previous")}
                      </span>
                      <span className="text-sm font-medium text-foreground">{previous.title}</span>
                    </Link>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {next ? (
                    <Link
                      to={helpPagePath(next.id)}
                      className="group flex min-w-0 flex-col items-end gap-1 border border-border bg-card px-4 py-3 text-right transition-colors hover:border-foreground/30 hover:bg-muted/40"
                    >
                      <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        {t("ui.help.page.next")}
                        <ArrowRightIcon className="size-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="text-sm font-medium text-foreground">{next.title}</span>
                    </Link>
                  ) : null}
                </nav>
              </main>
            </div>

            <HelpOnThisPage
              toc={doc.toc}
              activeHeadingId={activeHeadingId}
              onSelectHeading={scrollToHeading}
            />
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
