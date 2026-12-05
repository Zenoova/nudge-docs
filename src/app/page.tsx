import type { Metadata } from "next";

import { Document } from "@/components/document";
import { readPage } from "@/lib/content";
import { site } from "@/lib/site";

export function generateMetadata(): Metadata {
  return { title: { absolute: site.title }, description: readPage("index").description, alternates: { canonical: "/" } };
}

export default function Home() {
  return <Document html={readPage("index").html} />;
}
