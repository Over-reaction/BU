import defaultMdxComponents, { createRelativeLink } from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { source } from "@/lib/source";

export function getMDXComponents(page: typeof source.$inferPage) {
  return {
    ...defaultMdxComponents,
    a: createRelativeLink(source, page),
  } satisfies MDXComponents;
}
