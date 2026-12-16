# PenguinTools.UI guidance

## Goal

Players can complete the requested task across the UI and CLI boundary described in [architecture](docs/architecture.md).
Keep credentials, private implementation details and internal release settings out of public artifacts and notes.

## Deliverables

Include the affected controls, translations and any changed usage or contract in the owning document.
The [CLI](external/PenguinTools/AGENTS.md) is a separate repository. Edit backend catalogs there in `locales/`.
For releases, follow [publishing](docs/release.md) and [release notes](docs/changelog.md) for the UI repository and S3 mirror.

## UI and messages

- Use Base UI primitives with `render` and `mergeProps` as in `src/components/ui/`.
- Use `useTranslation()` for `ui.*` and `resolveMessage()` for CLI `MessageDescriptor` payloads.
- Keep toasts under the feature's `notify` group or `ui.common.notify` for shared messages. Give inline text separate keys.
- Reuse `ui.properties.<field>.description` for field tooltips. In `ui.zh-Hans.json`, end descriptions and notifications with `。` and omit it elsewhere.

## Acceptance criteria

Run the relevant [checks](docs/development.md#checks). Exercise the affected flow, including failure feedback.
Verify both catalogs resolve changed keys and [backend links](docs/development.md#ui-and-translations) work.
Use `vpx` for standalone TypeScript scripts.
