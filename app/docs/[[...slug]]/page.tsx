import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/spacious/page";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import { source } from "@/lib/source";

type Props = PageProps<"/docs/[[...slug]]">;

export function generateStaticParams() {
  return source.generateParams();
}

async function getPage(params: Props["params"]) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data } = await getPage(params);
  return { title: data.title, description: data.description };
}

export default async function DocumentationPage({ params }: Props) {
  const page = await getPage(params);
  const { body: Content, toc } = await page.data.load();

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <Content components={getMDXComponents(page)} />
      </DocsBody>
    </DocsPage>
  );
}
