import type { ExportSettings } from "@/stores/tool-page-store";

/** Matches WPF OptionModel.CanExecute. */
export function optionBuildCanExecute(settings: ExportSettings): boolean {
  return (
    settings.convertChart ||
    settings.convertAudio ||
    settings.convertJacket ||
    settings.convertBackground ||
    settings.generateEventXml
  );
}

/** Matches CHUNITHM option folder discovery (`A???`, 1-4 ASCII filename chars starting with A/a). */
export function isValidOptionName(value: string): boolean {
  const trimmed = value.trim();
  return (
    /^[Aa][\x21-\x7e]{0,3}$/.test(trimmed) &&
    !/[<>:"/\\|?*]/.test(trimmed) &&
    !trimmed.endsWith(".")
  );
}

/** Parses the UI batch size field; blank means automatic parallelism (`-1`). */
export function parseBatchSizeInput(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === "") return -1;
  if (!/^\d+$/.test(trimmed)) return null;
  const parsed = Number(trimmed);
  return Number.isSafeInteger(parsed) && parsed >= 1 ? parsed : null;
}

/** Formats a backend batch size (`-1` for automatic) for the UI input. */
export function formatBatchSizeInput(value: number): string {
  return value === -1 ? "" : String(value);
}
