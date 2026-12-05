import { describe, expect, it } from "vite-plus/test";
import {
  DEFAULT_HELP_TOPIC,
  HELP_TOPICS,
  getHelpDoc,
  getHelpDocs,
  helpPagePath,
  isHelpTopic,
} from "@/lib/help-docs";

describe("help docs registry", () => {
  it("loads all four MDX chapters with metadata and extracted TOC entries", () => {
    const { docs, isFallbackLocale } = getHelpDocs("zh-Hans");
    expect(isFallbackLocale).toBe(false);
    expect(docs.map((doc) => doc.id)).toEqual([...HELP_TOPICS]);

    for (const doc of docs) {
      expect(doc.title.length).toBeGreaterThan(0);
      expect(doc.toc.length).toBeGreaterThan(0);
    }
  });

  it("marks non-Chinese locales as fallback while keeping articles available", () => {
    const { docs, isFallbackLocale } = getHelpDocs("en");
    expect(isFallbackLocale).toBe(true);
    expect(docs).toHaveLength(HELP_TOPICS.length);
  });

  it("computes previous and next links across chapters", () => {
    const first = getHelpDoc("option", "zh-Hans");
    expect(first.previous).toBeNull();
    expect(first.next?.id).toBe("meta");

    const middle = getHelpDoc("til", "zh-Hans");
    expect(middle.previous?.id).toBe("meta");
    expect(middle.next?.id).toBe("audio");

    const last = getHelpDoc("audio", "zh-Hans");
    expect(last.previous?.id).toBe("til");
    expect(last.next).toBeNull();
  });

  it("validates topic ids and builds stable help paths", () => {
    expect(isHelpTopic("option")).toBe(true);
    expect(isHelpTopic("unknown")).toBe(false);
    expect(helpPagePath()).toBe(`/help/${DEFAULT_HELP_TOPIC}`);
    expect(helpPagePath("til", "section")).toBe("/help/til#section");
  });
});
