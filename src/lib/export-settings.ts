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
