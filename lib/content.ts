import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export type PageContent = {
  title: string;
  description: string;
  body: string;
};

const contentRoot = path.join(process.cwd(), "content", "pages");

export function getPageContent(slug: string): PageContent {
  const filePath = path.join(contentRoot, `${slug}.md`);
  const file = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(file);
  const html = marked.parse(content) as string;

  return {
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    body: html
  };
}
