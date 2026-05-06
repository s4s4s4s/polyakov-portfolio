import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import {
  type CaseFrontmatter,
  type CaseFull,
  type CaseMeta,
  isCaseCategory,
} from "@/types/case";

const PORTFOLIO_DIR = path.join(process.cwd(), "src", "content", "portfolio");
const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

const WORDS_PER_MINUTE = 200;

function readingTimeFromContent(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

type RawFrontmatter = Record<string, unknown>;

function parseStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function parseFrontmatter(raw: RawFrontmatter, slug: string): CaseFrontmatter {
  const title = typeof raw["title"] === "string" ? raw["title"] : slug;
  const summary = typeof raw["summary"] === "string" ? raw["summary"] : "";
  const client = typeof raw["client"] === "string" ? raw["client"] : "";
  const period = typeof raw["period"] === "string" ? raw["period"] : "";
  const date = typeof raw["date"] === "string" ? raw["date"] : "1970-01-01";
  const stack = parseStringArray(raw["stack"]);
  const categoryRaw = typeof raw["category"] === "string" ? raw["category"] : "";
  const category = isCaseCategory(categoryRaw) ? categoryRaw : "automation";
  const featured = raw["featured"] === true;
  const mock = raw["mock"] === true;
  const published = raw["published"] !== false;

  return {
    title,
    slug,
    summary,
    category,
    client,
    period,
    stack,
    date,
    featured,
    mock,
    published,
  };
}

function listMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
}

function readCaseFile(file: string): CaseFull {
  const fullPath = path.join(PORTFOLIO_DIR, file);
  const slug = file.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const fm = parseFrontmatter(data as RawFrontmatter, slug);
  return {
    ...fm,
    content,
    readingTimeMinutes: readingTimeFromContent(content),
  };
}

export function getAllCases(): CaseMeta[] {
  return listMdxFiles(PORTFOLIO_DIR)
    .map(readCaseFile)
    .filter((c) => c.published)
    .map(({ content: _content, ...meta }) => {
      void _content;
      return meta;
    })
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getFeaturedCases(limit = 3): CaseMeta[] {
  const all = getAllCases();
  const featured = all.filter((c) => c.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  const rest = all.filter((c) => !c.featured);
  return [...featured, ...rest].slice(0, limit);
}

export function getCaseBySlug(slug: string): CaseFull | null {
  const fileName = listMdxFiles(PORTFOLIO_DIR).find(
    (f) => f.replace(/\.mdx?$/, "") === slug,
  );
  if (!fileName) return null;
  const c = readCaseFile(fileName);
  if (!c.published) return null;
  return c;
}

export function listBlogFiles(): string[] {
  return listMdxFiles(BLOG_DIR);
}
