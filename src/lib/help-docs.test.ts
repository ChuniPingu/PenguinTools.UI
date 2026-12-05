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
  it("loads all four MDX chapters for both zh-Hans and en with metadata and TOC entries", () => {
    for (const [language, expectedLocale] of [
      ["zh-Hans", "zh-Hans"],
      ["en", "en"],
    ] as const) {
      const { docs } = getHelpDocs(language);
      expect(docs.map((doc) => doc.id)).toEqual([...HELP_TOPICS]);

      for (const doc of docs) {
        expect(doc.locale).toBe(expectedLocale);
        expect(doc.title.length).toBeGreaterThan(0);
        expect(doc.shortTitle.length).toBeGreaterThan(0);
        expect(doc.toc.length).toBeGreaterThan(0);
      }
    }
  });

  it("falls back to English docs for unsupported locales", () => {
    const { docs } = getHelpDocs("fr");
    expect(docs).toHaveLength(HELP_TOPICS.length);
    expect(docs[0]?.locale).toBe("en");
  });

  it("keeps cross-chapter #meta anchor ids aligned with option docs", () => {
    const zhMeta = getHelpDoc("meta", "zh-Hans").doc;
    const enMeta = getHelpDoc("meta", "en").doc;

    expect(zhMeta.toc.some((item) => item.id === "meta-main--指定基准难度")).toBe(true);
    expect(enMeta.toc.some((item) => item.id === "meta-main--set-the-baseline-chart")).toBe(true);
  });

  it("computes previous and next links across chapters", () => {
    const first = getHelpDoc("option", "en");
    expect(first.previous).toBeNull();
    expect(first.next?.id).toBe("meta");

    const middle = getHelpDoc("til", "en");
    expect(middle.previous?.id).toBe("meta");
    expect(middle.next?.id).toBe("audio");

    const last = getHelpDoc("audio", "en");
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
