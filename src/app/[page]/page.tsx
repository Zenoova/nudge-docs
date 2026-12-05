import type { Metadata } from "next";

import { Document } from "@/components/document";
import { readPage, slugs } from "@/lib/content";

export const dynamicParams = false;

export const generateStaticParams = () => slugs().map((page) => ({ page }));

export async function generateMetadata({ params }: PageProps<"/[page]">): Promise<Metadata> {
  const { page } = await params;
  const { title, description } = readPage(page);
  return { title, description, alternates: { canonical: `/${page}/` } };
}

export default async function MarkdownPage({ params }: PageProps<"/[page]">) {
  const { page } = await params;
  return <Document html={readPage(page).html} />;
}
