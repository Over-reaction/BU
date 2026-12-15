import { DocsLayout } from "@/components/docs-layout";
import { docsOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function DocumentationLayout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout {...docsOptions} tree={source.getPageTree()}>
      {children}
    </DocsLayout>
  );
}
