import { describe, expect, it } from "vite-plus/test";
import {
  formatBatchSizeInput,
  isValidOptionName,
  optionBuildCanExecute,
  parseBatchSizeInput,
} from "@/lib/export-settings";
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

describe("parseBatchSizeInput", () => {
  it("maps blank input to automatic (-1) and accepts positive integers", () => {
    expect(parseBatchSizeInput("")).toBe(-1);
    expect(parseBatchSizeInput("   ")).toBe(-1);
    expect(parseBatchSizeInput("1")).toBe(1);
    expect(parseBatchSizeInput("8")).toBe(8);
    expect(parseBatchSizeInput(" 16 ")).toBe(16);
  });

  it("rejects zero, negative, and non-integer values", () => {
    expect(parseBatchSizeInput("0")).toBeNull();
    expect(parseBatchSizeInput("-1")).toBeNull();
    expect(parseBatchSizeInput("1.5")).toBeNull();
    expect(parseBatchSizeInput("abc")).toBeNull();
  });
});

describe("formatBatchSizeInput", () => {
  it("formats -1 as blank and positive integers as strings", () => {
    expect(formatBatchSizeInput(-1)).toBe("");
    expect(formatBatchSizeInput(8)).toBe("8");
    expect(formatBatchSizeInput(1)).toBe("1");
  });
});
