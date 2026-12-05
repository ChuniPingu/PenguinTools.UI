import { useMemo } from "react";
import {
  AudioLinesIcon,
  BookOpenIcon,
  FileIcon,
  ImageIcon,
  LayersIcon,
  LibraryIcon,
  MusicIcon,
  PackageIcon,
  SettingsIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { getHelpDoc, isHelpTopic } from "@/lib/help-docs";
import { createExtractNavIcon, type NavIcon } from "@/lib/nav-extract-icon";

export interface NavItem {
  title: string;
  url: string;
  icon: NavIcon;
}

export interface NavGroup {
  id: string;
  label?: string;
  items: NavItem[];
}

export interface PageBreadcrumb {
  group: string;
  page: string;
}

const ExtractMusicIcon = createExtractNavIcon(MusicIcon);
const ExtractChartIcon = createExtractNavIcon(FileIcon);
const ExtractAudioIcon = createExtractNavIcon(AudioLinesIcon);
const ExtractStageIcon = createExtractNavIcon(LayersIcon);

export function useNavGroups(): NavGroup[] {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        id: "help",
        items: [{ title: t("ui.nav.pages.help"), url: "/help", icon: BookOpenIcon }],
      },
      {
        id: "convert",
        label: t("ui.nav.groups.convert"),
        items: [
          { title: t("ui.nav.pages.option"), url: "/option", icon: PackageIcon },
          { title: t("ui.nav.pages.chart"), url: "/chart", icon: FileIcon },
          { title: t("ui.nav.pages.jacket"), url: "/jacket", icon: ImageIcon },
          { title: t("ui.nav.pages.audio"), url: "/audio", icon: AudioLinesIcon },
          { title: t("ui.nav.pages.stage"), url: "/stage", icon: LayersIcon },
        ],
      },
      {
        id: "extract",
        label: t("ui.nav.groups.extract"),
        items: [
          { title: t("ui.nav.pages.extractMusic"), url: "/extract/music", icon: ExtractMusicIcon },
          { title: t("ui.nav.pages.extractChart"), url: "/extract/chart", icon: ExtractChartIcon },
          { title: t("ui.nav.pages.extractAudio"), url: "/extract/audio", icon: ExtractAudioIcon },
          { title: t("ui.nav.pages.extractStage"), url: "/extract/stage", icon: ExtractStageIcon },
        ],
      },
      {
        id: "system",
        label: t("ui.nav.groups.system"),
        items: [
          { title: t("ui.nav.pages.assets"), url: "/assets", icon: LibraryIcon },
          { title: t("ui.nav.pages.misc"), url: "/misc", icon: SettingsIcon },
        ],
      },
    ],
    [t],
  );
}

export function isNavItemActive(pathname: string, url: string): boolean {
  if (pathname === url) return true;
  if (url === "/assets" && pathname.startsWith("/assets/")) return true;
  if (url === "/help" && pathname.startsWith("/help/")) return true;
  return false;
}

export function usePageBreadcrumb(pathname: string): PageBreadcrumb {
  const { t, i18n } = useTranslation();
  const navGroups = useNavGroups();

  return useMemo(() => {
    if (pathname === "/help" || pathname.startsWith("/help/")) {
      const topicSegment = pathname.slice("/help/".length).split("/")[0];
      const helpLabel = t("ui.nav.pages.help");
      if (isHelpTopic(topicSegment)) {
        const { doc } = getHelpDoc(topicSegment, i18n.language);
        return { group: helpLabel, page: doc.shortTitle };
      }
      return { group: t("ui.nav.groups.system"), page: helpLabel };
    }

    for (const group of navGroups) {
      for (const item of group.items) {
        if (isNavItemActive(pathname, item.url)) {
          return { group: group.label ?? item.title, page: item.title };
        }
      }
    }

    const appName = t("ui.app.name");
    return { group: appName, page: appName };
  }, [i18n.language, navGroups, pathname, t]);
}
