import type { ComponentType } from "react";
import type { MDXProps } from "mdx/types";
import OptionDocZh, {
  frontmatter as optionMetaZh,
  toc as optionTocZh,
} from "@/content/help/zh-Hans/option.mdx";
import MetaDocZh, {
  frontmatter as metaMetaZh,
  toc as metaTocZh,
} from "@/content/help/zh-Hans/meta.mdx";
import TilDocZh, {
  frontmatter as tilMetaZh,
  toc as tilTocZh,
} from "@/content/help/zh-Hans/til.mdx";
import AudioDocZh, {
  frontmatter as audioMetaZh,
  toc as audioTocZh,
} from "@/content/help/zh-Hans/audio.mdx";
import OptionDocEn, {
  frontmatter as optionMetaEn,
  toc as optionTocEn,
} from "@/content/help/en/option.mdx";
import MetaDocEn, { frontmatter as metaMetaEn, toc as metaTocEn } from "@/content/help/en/meta.mdx";
import TilDocEn, { frontmatter as tilMetaEn, toc as tilTocEn } from "@/content/help/en/til.mdx";
import AudioDocEn, {
  frontmatter as audioMetaEn,
  toc as audioTocEn,
} from "@/content/help/en/audio.mdx";

export const HELP_TOPICS = ["option", "meta", "til", "audio"] as const;
export type HelpTopicId = (typeof HELP_TOPICS)[number];

export interface HelpTocItem {
  id: string;
  value: string;
  depth: number;
}

export interface HelpDocEntry {
  id: HelpTopicId;
  title: string;
  shortTitle: string;
  description?: string;
  Component: ComponentType<MDXProps>;
  toc: HelpTocItem[];
  locale: "zh-Hans" | "en";
}

interface RawTocNode {
  id?: string;
  value: string;
  depth: number;
  children?: RawTocNode[];
}

interface HelpMdxSource {
  id: HelpTopicId;
  Component: ComponentType<MDXProps>;
  frontmatter: {
    title: string;
    description?: string;
    shortTitle?: string;
  };
  toc: readonly RawTocNode[] | undefined;
}

function flattenToc(nodes: readonly RawTocNode[] | undefined, maxDepth = 3): HelpTocItem[] {
  if (!nodes?.length) return [];
  const items: HelpTocItem[] = [];
  const walk = (list: readonly RawTocNode[]) => {
    for (const node of list) {
      if (node.id && node.depth >= 2 && node.depth <= maxDepth) {
        items.push({ id: node.id, value: node.value, depth: node.depth });
      }
      if (node.children?.length) {
        walk(node.children);
      }
    }
  };
  walk(nodes);
  return items;
}

function createHelpDocs(
  locale: "zh-Hans" | "en",
  sources: readonly HelpMdxSource[],
): readonly HelpDocEntry[] {
  return sources.map(({ id, Component, frontmatter, toc }) => ({
    id,
    title: frontmatter.title,
    shortTitle: frontmatter.shortTitle ?? frontmatter.title,
    description: frontmatter.description,
    Component,
    toc: flattenToc(toc),
    locale,
  }));
}

const ZH_HANS_DOCS = createHelpDocs("zh-Hans", [
  { id: "option", Component: OptionDocZh, frontmatter: optionMetaZh, toc: optionTocZh },
  { id: "meta", Component: MetaDocZh, frontmatter: metaMetaZh, toc: metaTocZh },
  { id: "til", Component: TilDocZh, frontmatter: tilMetaZh, toc: tilTocZh },
  { id: "audio", Component: AudioDocZh, frontmatter: audioMetaZh, toc: audioTocZh },
]);

const EN_DOCS = createHelpDocs("en", [
  { id: "option", Component: OptionDocEn, frontmatter: optionMetaEn, toc: optionTocEn },
  { id: "meta", Component: MetaDocEn, frontmatter: metaMetaEn, toc: metaTocEn },
  { id: "til", Component: TilDocEn, frontmatter: tilMetaEn, toc: tilTocEn },
  { id: "audio", Component: AudioDocEn, frontmatter: audioMetaEn, toc: audioTocEn },
]);

export const DEFAULT_HELP_TOPIC: HelpTopicId = "option";

export function isHelpTopic(value: string | undefined): value is HelpTopicId {
  return value != null && (HELP_TOPICS as readonly string[]).includes(value);
}

export function helpPagePath(topic: HelpTopicId = DEFAULT_HELP_TOPIC, hash?: string): string {
  const base = `/help/${topic}`;
  return hash ? `${base}#${encodeURIComponent(hash)}` : base;
}

export function getHelpDocs(language: string): {
  docs: readonly HelpDocEntry[];
} {
  const isZh = language.toLowerCase().startsWith("zh");
  return {
    docs: isZh ? ZH_HANS_DOCS : EN_DOCS,
  };
}

export function getHelpDoc(
  topic: HelpTopicId,
  language: string,
): {
  doc: HelpDocEntry;
  previous: HelpDocEntry | null;
  next: HelpDocEntry | null;
  docs: readonly HelpDocEntry[];
} {
  const { docs } = getHelpDocs(language);
  const index = docs.findIndex((entry) => entry.id === topic);
  const resolvedIndex = index >= 0 ? index : 0;

  return {
    doc: docs[resolvedIndex]!,
    previous: resolvedIndex > 0 ? docs[resolvedIndex - 1]! : null,
    next: resolvedIndex < docs.length - 1 ? docs[resolvedIndex + 1]! : null,
    docs,
  };
}
