import { llms } from "fumadocs-core/source";
import { notFound } from "next/navigation";
import { source } from "@/lib/source";

export const dynamic = "force-static";
export const dynamicParams = false;

const markdown = llms(source, {
  renderPage: (page) => page.data.getText("raw"),
});

export async function generateStaticParams() {
  const files = await markdown.files();
  return files
    .filter((path) => path.endsWith(".md"))
    .map((path) => ({ slug: path.slice(1).split("/").map(decodeURIComponent) }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/llms.mdx/[...slug]">,
) {
  const { slug } = await params;
  return (await markdown.serve(`/${slug.join("/")}`)) ?? notFound();
}
