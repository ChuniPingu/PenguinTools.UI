import type { ComponentType } from "react";
import type { MDXProps } from "mdx/types";
import OptionDoc, {
  frontmatter as optionMeta,
  toc as optionToc,
} from "@/content/help/zh-Hans/option.mdx";
import MetaDoc, { frontmatter as metaMeta, toc as metaToc } from "@/content/help/zh-Hans/meta.mdx";
import TilDoc, { frontmatter as tilMeta, toc as tilToc } from "@/content/help/zh-Hans/til.mdx";
import AudioDoc, {
  frontmatter as audioMeta,
  toc as audioToc,
} from "@/content/help/zh-Hans/audio.mdx";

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

const ZH_HANS_DOCS: readonly HelpDocEntry[] = [
  {
    id: "option",
    title: optionMeta.title,
    shortTitle: optionMeta.shortTitle ?? optionMeta.title,
    description: optionMeta.description,
    Component: OptionDoc,
    toc: flattenToc(optionToc),
    locale: "zh-Hans",
  },
  {
    id: "meta",
    title: metaMeta.title,
    shortTitle: metaMeta.shortTitle ?? metaMeta.title,
    description: metaMeta.description,
    Component: MetaDoc,
    toc: flattenToc(metaToc),
    locale: "zh-Hans",
  },
  {
    id: "til",
    title: tilMeta.title,
    shortTitle: tilMeta.shortTitle ?? tilMeta.title,
    description: tilMeta.description,
    Component: TilDoc,
    toc: flattenToc(tilToc),
    locale: "zh-Hans",
  },
  {
    id: "audio",
    title: audioMeta.title,
    shortTitle: audioMeta.shortTitle ?? audioMeta.title,
    description: audioMeta.description,
    Component: AudioDoc,
    toc: flattenToc(audioToc),
    locale: "zh-Hans",
  },
];

export const DEFAULT_HELP_TOPIC: HelpTopicId = "option";

export function isHelpTopic(value: string | undefined): value is HelpTopicId {
  return value != null && (HELP_TOPICS as readonly string[]).includes(value);
}

export function helpPagePath(topic: HelpTopicId = DEFAULT_HELP_TOPIC, hash?: string): string {
  const base = `/help/${topic}`;
  return hash ? `${base}#${encodeURIComponent(hash)}` : base;
}

export function getHelpDocs(_language: string): {
  docs: readonly HelpDocEntry[];
  isFallbackLocale: boolean;
} {
  const isZh = _language.toLowerCase().startsWith("zh");
  return {
    docs: ZH_HANS_DOCS,
    isFallbackLocale: !isZh,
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
  isFallbackLocale: boolean;
} {
  const { docs, isFallbackLocale } = getHelpDocs(language);
  const index = docs.findIndex((entry) => entry.id === topic);
  const resolvedIndex = index >= 0 ? index : 0;

  return {
    doc: docs[resolvedIndex]!,
    previous: resolvedIndex > 0 ? docs[resolvedIndex - 1]! : null,
    next: resolvedIndex < docs.length - 1 ? docs[resolvedIndex + 1]! : null,
    docs,
    isFallbackLocale,
  };
}
