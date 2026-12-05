import { describe, expect, it } from "vite-plus/test";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import i18n from "@/i18n";
import { HELP_TOPICS, getHelpDoc } from "@/lib/help-docs";
import { HelpPage } from "@/pages/system/HelpPage";

function renderHelp(path: string) {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/help/:topic" element={<HelpPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("HelpPage", () => {
  it("renders every MDX help chapter in Chinese with navigation, diagrams, and TOC", async () => {
    await i18n.changeLanguage("zh-Hans");

    for (const topic of HELP_TOPICS) {
      const { doc } = getHelpDoc(topic, "zh-Hans");
      const html = renderHelp(`/help/${topic}`);
      expect(html).toContain("<article");
      expect(html).toContain(doc.title);
      expect(html).toContain("帮助目录");
      expect(html).toContain("本页目录");
      if (doc.toc.length > 0) {
        expect(html).toContain(doc.toc[0].value);
      }
    }

    const tilHtml = renderHelp("/help/til");
    expect(tilHtml).toContain("<svg");
    expect(tilHtml).toContain("/help/slide-node-til-preview.webp");
    expect(tilHtml).toContain("部分重叠");

    const audioHtml = renderHelp("/help/audio");
    expect(audioHtml).toContain("/help/insert-blank-measure.png");
    expect(audioHtml).toContain("/help/bgm-preview-range.png");

    const metaHtml = renderHelp("/help/meta");
    expect(metaHtml).toContain("#meta wall");
    expect(metaHtml).toContain("#meta bg_offset");
    expect(metaHtml).toContain("#meta nf_color");
    expect(metaHtml).toContain("#meta ignore");
  });

  it("renders every MDX help chapter in English without fallback notice", async () => {
    await i18n.changeLanguage("en");

    for (const topic of HELP_TOPICS) {
      const { doc } = getHelpDoc(topic, "en");
      const html = renderHelp(`/help/${topic}`);
      expect(html).toContain("<article");
      expect(html).toContain(doc.title);
      expect(html).toContain("Topics");
      expect(html).toContain("On this page");
      expect(html).not.toContain("Chinese documentation");
      if (doc.toc.length > 0) {
        expect(html).toContain(doc.toc[0].value);
      }
    }

    const tilHtml = renderHelp("/help/til");
    expect(tilHtml).toContain("<svg");
    expect(tilHtml).toContain("/help/slide-node-til-preview.webp");
    expect(tilHtml).toContain("Partial overlap");
    expect(tilHtml).toContain("Nested overlap");
    expect(tilHtml).toContain("Exact overlap conflict");

    const audioHtml = renderHelp("/help/audio");
    expect(audioHtml).toContain("/help/insert-blank-measure.png");
    expect(audioHtml).toContain("/help/bgm-preview-range.png");

    const metaHtml = renderHelp("/help/meta");
    expect(metaHtml).toContain("#meta wall");
    expect(metaHtml).toContain("#meta bg_offset");
    expect(metaHtml).toContain("#meta nf_color");
    expect(metaHtml).toContain("#meta ignore");

    await i18n.changeLanguage("zh-Hans");
  });
});
