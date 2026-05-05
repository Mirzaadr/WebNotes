import { Readability } from "@mozilla/readability";
import TurndownService from "turndown";

export function extractFromDocument(doc: Document) {
  const reader = new Readability(doc.cloneNode(true) as Document);
  const article = reader.parse();

  if (!article) {
    return { error: "Extraction failed" };
  }

  const turndown = new TurndownService();

  return {
    title: article.title,
    markdown: turndown.turndown(article.content || ""),
  };
}