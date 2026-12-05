import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { marked } from "marked";

// The pages of the site are the Markdown files of `content/`: `support.md` is `/support/`, `index.md` is the home page.

const folder = path.join(process.cwd(), "content");

export type Page = { title: string; description: string; html: string };

/** Every page but the home page. */
export const slugs = () =>
  readdirSync(folder)
    .filter((file) => file.endsWith(".md") && file !== "index.md")
    .map((file) => file.slice(0, -3));

/** A page of `content/`. The HTML written in the Markdown is kept as it is: these files are ours. */
export function readPage(slug: string): Page {
  const { data, content } = matter(readFileSync(path.join(folder, `${slug}.md`), "utf8"));
  return { title: String(data.Title ?? slug), description: String(data.Description ?? ""), html: marked.parse(content, { async: false }) };
}
