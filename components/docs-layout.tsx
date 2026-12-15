"use client";

import {
  DocsLayout as SpaciousLayout,
  type DocsLayoutProps,
  useSpaciousLayout,
} from "fumadocs-ui/layouts/spacious";
import { MarkdownCopyButton } from "fumadocs-ui/layouts/spacious/page";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

function DocsActions({ className, ...props }: ComponentProps<"div">) {
  const { slots } = useSpaciousLayout();
  const pathname = usePathname().replace(/\/$/, "");
  const markdownUrl = `/llms.mdx${pathname}.md`;

  return (
    <div {...props} className={cn("flex shrink-0 items-center gap-2", className)}>
      <MarkdownCopyButton key={markdownUrl} markdownUrl={markdownUrl} />
      {slots.themeSwitch && <slots.themeSwitch />}
    </div>
  );
}

export function DocsLayout({ slots, ...props }: DocsLayoutProps) {
  return (
    <SpaciousLayout
      {...props}
      slots={{ ...slots, actions: DocsActions, themeSwitch: ThemeToggle }}
    />
  );
}
