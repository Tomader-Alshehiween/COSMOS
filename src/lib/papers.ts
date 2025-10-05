// src/lib/papers.ts
import fs from "fs";
import path from "path";

export type Category =
  | "All"
  | "Health"
  | "Agriculture"
  | "Environment"
  | "Smart Cities"
  | "Other";

export type Paper = {
  title: string;
  url: string;
  slug: string;
  category: Category;
  abstract?: string;
};

// ✅ أضيفي هذا فوق inferCategory عشان يكون متاح في الواجهة
export const CATEGORIES: Category[] = [
  "All",
  "Health",
  "Agriculture",
  "Environment",
  "Smart Cities",
  "Other",
];

function inferCategory(title: string): Category {
  const t = title.toLowerCase();
  if (/(human|mouse|mice|rat|bone|muscle|cardio|heart|neuro|brain|immune|tissue|cell|stem|astronaut|microgravity|spaceflight|vascular)/i.test(t)) return "Health";
  if (/(plant|arabidopsis|wheat|rice|maize|corn|tomato|soy|seed|root|leaf|photosynth|hydroponic|led|crop|microalgae|algae)/i.test(t)) return "Agriculture";
  if (/(climate|ecosystem|environment|radiation|material|microbiome|soil|water reuse|pollution)/i.test(t)) return "Environment";
  if (/(sensor|sensing|planning|sustainab|modeling|data|urban|smart|iot)/i.test(t)) return "Smart Cities";
  return "Other";
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 120);
}

export async function fetchPapers(): Promise<Paper[]> {
  const filePath = path.join(process.cwd(), "public", "data", "papers-with-abstract.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const jsonData = JSON.parse(fileContent);

  const papers: Paper[] = jsonData.map((row: any) => ({
    title: row.Title.trim(),
    url: row.Link.trim(),
    slug: slugify(row.Title),
    category: inferCategory(row.Title),
    abstract: row.Abstract || undefined,
  }));

  return papers;
}

export async function fetchPaperBySlug(slug: string): Promise<Paper | null> {
  const all = await fetchPapers();
  return all.find((p) => p.slug === slug) ?? null;
}
