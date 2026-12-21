import { EDITOR_TARGETS, type EditorTarget } from "@/lib/cli-commands";
import { useTranslation } from "react-i18next";
import { PropertyRow } from "@/components/layout/PropertyRow";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const formats = ["mgxc", "ugc"] as const;
export type EditorChartFormat = (typeof formats)[number];
const formatLabel = (format: EditorChartFormat) => format.toUpperCase();

export function EditorChartFormatField({
  id,
  value,
  onChange,
}: Readonly<{
  id: string;
  value: EditorChartFormat;
  onChange: (format: EditorChartFormat) => void;
}>) {
  const { t } = useTranslation();
  return (
    <PropertyRow label={t("ui.properties.chartFormat.label")} htmlFor={id}>
      <Combobox
        items={formats}
        value={value}
        onValueChange={(next) => {
          if (next) onChange(next);
        }}
        itemToStringLabel={formatLabel}
        itemToStringValue={formatLabel}
      >
        <ComboboxInput id={id} className="w-full max-w-md" readOnly />
        <ComboboxContent>
          <ComboboxList>
            {(format) => (
              <ComboboxItem key={format} value={format}>
                {formatLabel(format)}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </PropertyRow>
  );
}

export function EditorTargetField({
  id,
  value,
  onChange,
}: Readonly<{
  id: string;
  value: EditorTarget;
  onChange: (target: EditorTarget) => void;
}>) {
  const { t } = useTranslation();
  const label = (target: EditorTarget) => t(`ui.properties.editorTarget.options.${target}`);
  return (
    <PropertyRow
      label={t("ui.properties.editorTarget.label")}
      description={t("ui.properties.editorTarget.description")}
      htmlFor={id}
    >
      <Combobox
        items={EDITOR_TARGETS}
        value={value}
        onValueChange={(next) => {
          if (next) onChange(next);
        }}
        itemToStringLabel={label}
        itemToStringValue={(target) => target}
      >
        <ComboboxInput id={id} className="w-full max-w-md" readOnly />
        <ComboboxContent>
          <ComboboxList>
            {(target) => (
              <ComboboxItem key={target} value={target}>
                {label(target)}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {value === "extended" && (
        <p className="mt-1.5 text-xs text-muted-foreground">
          {t("ui.properties.editorTarget.extendedHint")}
        </p>
      )}
    </PropertyRow>
  );
}
