/// <reference types="vite/client" />

declare module "*.mdx" {
  import type { ComponentType } from "react";
  import type { MDXProps } from "mdx/types";

  export interface HelpDocFrontmatter {
    title: string;
    description?: string;
    shortTitle?: string;
    order?: number;
  }

  export interface HelpDocTocEntry {
    id?: string;
    value: string;
    depth: number;
    children?: HelpDocTocEntry[];
  }

  export const frontmatter: HelpDocFrontmatter;
  export const toc: HelpDocTocEntry[];
  const MDXContent: ComponentType<MDXProps>;
  export default MDXContent;
}
