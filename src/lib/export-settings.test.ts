import { describe, expect, it } from "vite-plus/test";
import { isValidOptionName, optionBuildCanExecute } from "@/lib/export-settings";
import { DEFAULT_EXPORT_SETTINGS } from "@/stores/tool-page-store";

describe("isValidOptionName", () => {
  it("accepts 1 to 4 ASCII filename characters starting with A", () => {
    expect(isValidOptionName("A")).toBe(true);
    expect(isValidOptionName("A1")).toBe(true);
    expect(isValidOptionName("a01")).toBe(true);
    expect(isValidOptionName("A001")).toBe(true);
    expect(isValidOptionName("AFOA")).toBe(true);
  });

  it("rejects empty, overly long, non-A-prefixed, or invalid filename values", () => {
    expect(isValidOptionName("")).toBe(false);
    expect(isValidOptionName("B001")).toBe(false);
    expect(isValidOptionName("MINE")).toBe(false);
    expect(isValidOptionName("A0001")).toBe(false);
    expect(isValidOptionName("A 1")).toBe(false);
    expect(isValidOptionName("A.")).toBe(false);
    expect(isValidOptionName("A/1")).toBe(false);
    expect(isValidOptionName("A中")).toBe(false);
  });
});

describe("optionBuildCanExecute", () => {
  it("matches WPF OptionModel.CanExecute", () => {
    expect(optionBuildCanExecute(DEFAULT_EXPORT_SETTINGS)).toBe(true);
    expect(
      optionBuildCanExecute({
        ...DEFAULT_EXPORT_SETTINGS,
        convertChart: false,
        convertAudio: false,
        convertJacket: false,
        convertBackground: false,
        generateEventXml: false,
        customReleaseTagXml: true,
        customGenre: false,
        overrideChartGenre: true,
      }),
    ).toBe(false);
    expect(
      optionBuildCanExecute({
        ...DEFAULT_EXPORT_SETTINGS,
        convertChart: false,
        convertAudio: false,
        convertJacket: false,
        convertBackground: false,
        generateEventXml: true,
        customReleaseTagXml: false,
        customGenre: true,
        overrideChartGenre: false,
      }),
    ).toBe(true);
  });
});
