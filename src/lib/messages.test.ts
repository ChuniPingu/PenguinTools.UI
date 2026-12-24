import { afterEach, describe, expect, it } from "vite-plus/test";
import i18n from "@/i18n";
import { formatDiagnosticTime, resolveDiagnosticTitle, resolveMessage } from "@/lib/messages";
import messagesEn from "@/locales/messages.en.json";
import messagesZh from "@/locales/messages.zh-Hans.json";

afterEach(async () => {
  await i18n.changeLanguage("en");
});

describe.each([
  {
    language: "zh-Hans",
    start: "谱面开头",
    beat: "2 小节，3 拍",
    offset: "2 小节 3 拍 + 12 Tick",
    fallback: "时间：480 tick",
  },
  {
    language: "en",
    start: "Start of chart",
    beat: "Bar 2, beat 3",
    offset: "Bar 2, beat 3 + 12 ticks",
    fallback: "Time: 480 ticks",
  },
])("diagnostic time in $language", ({ language, start, beat, offset, fallback }) => {
  it("names the chart start with or without a musical position", async () => {
    await i18n.changeLanguage(language);
    expect(formatDiagnosticTime({ time: 0 })).toBe(start);
    expect(formatDiagnosticTime({ timePosition: { bar: 1, beat: 1, tickOffset: 0 } })).toBe(start);
  });

  it("uses the supplied musical position even when the raw time is zero", async () => {
    await i18n.changeLanguage(language);
    expect(
      formatDiagnosticTime({ time: 0, timePosition: { bar: 2, beat: 3, tickOffset: 0 } }),
    ).toBe(beat);
  });

  it("preserves nonzero offsets and raw positions without inventing a bar number", async () => {
    await i18n.changeLanguage(language);
    expect(formatDiagnosticTime({ timePosition: { bar: 2, beat: 3, tickOffset: 12 } })).toBe(
      offset,
    );
    expect(formatDiagnosticTime({ time: 480 })).toBe(fallback);
    expect(formatDiagnosticTime({})).toBe("");
  });
});

it("renders a concrete adjustment from backend diagnostic arguments", async () => {
  await i18n.changeLanguage("zh-Hans");
  expect(
    resolveMessage({
      key: "diag.warn.editor_width_adjusted",
      args: { arg0: "UGC v9", arg1: "SLIDE", arg2: 20, arg3: 16 },
    }),
  ).toBe("输出 UGC v9 时，SLIDE 的宽度已从 20 调整为 16。");
});

function leafKeys(value: object, prefix = ""): string[] {
  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof child === "string" ? [path] : leafKeys(child, path);
  });
}

it("provides catalog titles for every diagnostic and application message in both languages", () => {
  for (const catalog of [messagesEn, messagesZh]) {
    const messages = leafKeys({ app: catalog.app, cli: catalog.cli, diag: catalog.diag });
    const titles = leafKeys(catalog.titles);
    expect(titles).toEqual(expect.arrayContaining(messages));
  }
  expect(leafKeys(messagesEn.titles).sort()).toEqual(leafKeys(messagesZh.titles).sort());
});

it("interpolates diagnostic titles and falls back for unknown future messages", async () => {
  await i18n.changeLanguage("zh-Hans");
  expect(
    resolveDiagnosticTitle({
      key: "diag.mgcrit.invalid_number",
      args: { arg0: "BPM", arg1: "fast" },
    }),
  ).toBe("BPM 填写不正确");
  expect(resolveDiagnosticTitle({ key: "future.diagnostic" })).toBe("future.diagnostic");
});

it.each(["en", "zh-Hans"])("explains editor incompatibilities in %s", async (language) => {
  await i18n.changeLanguage(language);
  const diagnostic = {
    key: "diag.mgcrit.editor_target_air_direction",
    args: { arg0: "Margrete 1.9" },
  };
  const title = resolveDiagnosticTitle(diagnostic);
  for (const term of ["UGC", "AIR-HOLD", "AIR-SLIDE"]) expect(title).toContain(term);
  expect(resolveMessage(diagnostic)).toContain("MGXC");
  const hiddenLine = {
    key: "diag.mgcrit.editor_target_no_line",
    args: { arg0: "Margrete 1.8" },
  };
  const centerLine = language === "en" ? "center line" : "中线";
  expect(resolveDiagnosticTitle(hiddenLine)).toContain("Margrete 1.8");
  expect(resolveDiagnosticTitle(hiddenLine)).toContain(centerLine);
  expect(resolveMessage(hiddenLine)).toContain(centerLine);
  expect(resolveMessage(hiddenLine)).toContain("Margrete 1.9");
  const partialLine = { key: "diag.mgcrit.editor_target_slide_lines" };
  expect(resolveDiagnosticTitle(partialLine)).toContain(centerLine);
  expect(resolveMessage(partialLine)).toContain(centerLine);
  expect(resolveMessage(partialLine)).toContain("Giftia");
  const invalid = { key: "diag.mgcrit.invalid_slide_lines" };
  expect(resolveDiagnosticTitle(invalid)).toContain(centerLine);
  expect(resolveMessage(invalid)).toContain(centerLine);
  expect(resolveMessage(invalid)).not.toMatch(/xns1|ordinal|metadata|MGR_|diag\./);
  expect(resolveMessage({ key: "diag.warn.c2s_segmented_slide_judgements" })).toContain(centerLine);
});

it.each(["en", "zh-Hans"])(
  "distinguishes AIR-HOLD conversion and repair in %s",
  async (language) => {
    await i18n.changeLanguage(language);
    const controls = { key: "diag.warn.ugc_air_hold_controls" };
    expect(resolveMessage(controls)).toContain("AIR-ACTION");
    const repaired = { key: "diag.warn.ugc_legacy_air_hold_normalized" };
    expect(resolveMessage(repaired)).toContain(language === "en" ? "older editor" : "旧版制谱器");
    expect(resolveMessage(repaired)).not.toMatch(/AIR-ACTION|judgement|判定/i);
  },
);

it.each(["en", "zh-Hans"])("names the AIR-CRUSH axis setting in %s", async (language) => {
  await i18n.changeLanguage(language);
  const legacy = {
    key: "diag.mgcrit.editor_target_rotation",
    args: { arg0: "Margrete 1.8" },
  };
  const title = resolveDiagnosticTitle(legacy);
  expect(title).toContain("Margrete 1.8");
  expect(title).toContain(language === "en" ? "X axis" : "X 轴");
  const manual = resolveMessage({ key: "diag.mgcrit.legacy_crash_attributes" });
  const alternative = resolveMessage(legacy);
  for (const text of [manual, alternative]) {
    expect(text).toContain(language === "en" ? "Axis Type" : "轴类型");
    expect(text).toContain(language === "en" ? "X Axis (Normal)" : "X 轴");
  }
  expect(alternative).toContain("Margrete 1.9");
  expect(manual).toContain(language === "en" ? "interval to 0" : "间隔设为 0");
});

it.each(["en", "zh-Hans"])(
  "suggests fixes specific to each chart setting in %s",
  async (language) => {
    await i18n.changeLanguage(language);
    const copyright = resolveMessage({
      key: "diag.mgcrit.ugc_metadata_too_long",
      args: { arg0: 68000, arg1: 65535 },
    });
    expect(copyright).toContain("68000");
    expect(copyright).toContain("65535");
    expect(copyright).not.toContain("MGXC");
    expect(resolveMessage({ key: "diag.mgcrit.editor_origin_conflict" })).toContain(
      i18n.t("ui.properties.blankMeasure.label"),
    );
    const c2s = resolveMessage({ key: "diag.mgcrit.unsupported_legacy_crash" });
    expect(c2s).toContain(language === "en" ? "fixed interval" : "固定间隔");
    expect(c2s).not.toContain("0");
  },
);
