import type { ComponentProps, ComponentType } from "react";
import type { MDXComponents, MDXProps } from "mdx/types";
import { Link } from "react-router-dom";
import { ExternalLinkIcon } from "lucide-react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { HelpScreenshot } from "@/components/help/HelpScreenshot";
import { DocCallout } from "@/components/help/docs/DocCallout";
import { DocCard, DocCards } from "@/components/help/docs/DocCards";
import { DocCodeBlock } from "@/components/help/docs/DocCodeBlock";
import { DocFile, DocFiles, DocFolder } from "@/components/help/docs/DocFiles";
import { DocStep, DocSteps } from "@/components/help/docs/DocSteps";
import { TilOverlapDiagram } from "@/components/help/diagrams/TilOverlapDiagram";
import { isTauriRuntime } from "@/lib/tauri-cli";

function DocLink({ href, children, ...props }: ComponentProps<"a">) {
  if (!href) {
    return <a {...props}>{children}</a>;
  }

  if (href.startsWith("#") || href.startsWith("/")) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      className="inline-flex items-baseline gap-1"
      onClick={(event) => {
        if (!isTauriRuntime()) return;
        event.preventDefault();
        void openUrl(href);
      }}
    >
      <span>{children}</span>
      <ExternalLinkIcon className="size-3 shrink-0 translate-y-px opacity-70" aria-hidden="true" />
    </a>
  );
}

function DocImage({ src, alt, title }: ComponentProps<"img">) {
  if (!src) return null;
  const caption = title ?? alt;

  return (
    <figure data-not-typeset className="my-4 space-y-1.5">
      <HelpScreenshot
        src={src}
        alt={alt ?? ""}
        className="max-h-56 border-border/70 bg-muted/25 object-contain"
      />
      {caption ? (
        <figcaption className="text-center text-xs text-muted-foreground">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

function DocTable({ children, ...props }: ComponentProps<"table">) {
  return (
    <div className="typeset-scroll">
      <table {...props}>{children}</table>
    </div>
  );
}

const HELP_MDX_COMPONENTS: MDXComponents = {
  a: DocLink,
  img: DocImage,
  pre: DocCodeBlock,
  table: DocTable,
  Callout: DocCallout,
  Steps: DocSteps,
  Step: DocStep,
  Files: DocFiles,
  Folder: DocFolder,
  File: DocFile,
  Cards: DocCards,
  Card: DocCard,
  Screenshot: HelpScreenshot,
  TilOverlapDiagram,
};

export function HelpMdxArticle({
  Component,
}: Readonly<{
  Component: ComponentType<MDXProps>;
}>) {
  return <Component components={HELP_MDX_COMPONENTS} />;
}
