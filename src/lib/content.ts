import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "content");
const ROADMAPS_DIR = path.join(CONTENT_DIR, "roadmaps");
const BLOG_DIR = path.join(CONTENT_DIR, "blog");

export type RoadmapMeta = {
  slug: string;
  title: string;
  description: string;
  topics: string[];
};

export type TopicResource = {
  title: string;
  url: string;
};

export type Topic = {
  slug: string;
  roadmapSlug: string;
  title: string;
  resources: TopicResource[];
  contentHtml: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correct: number;
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  contentHtml: string;
};

async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark().use(remarkHtml).process(markdown);
  return result.toString();
}

export function getRoadmapSlugs(): string[] {
  return fs.readdirSync(ROADMAPS_DIR).filter((entry) =>
    fs.statSync(path.join(ROADMAPS_DIR, entry)).isDirectory()
  );
}

export function getRoadmapMeta(roadmapSlug: string): RoadmapMeta {
  const raw = fs.readFileSync(
    path.join(ROADMAPS_DIR, roadmapSlug, "roadmap.json"),
    "utf-8"
  );
  const data = JSON.parse(raw) as Omit<RoadmapMeta, "slug">;
  return { slug: roadmapSlug, ...data };
}

export function getAllRoadmaps(): RoadmapMeta[] {
  return getRoadmapSlugs().map(getRoadmapMeta);
}

export async function getTopic(
  roadmapSlug: string,
  topicSlug: string
): Promise<Topic> {
  const filePath = path.join(
    ROADMAPS_DIR,
    roadmapSlug,
    "topics",
    `${topicSlug}.md`
  );
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const contentHtml = await markdownToHtml(content);

  return {
    slug: topicSlug,
    roadmapSlug,
    title: data.title as string,
    resources: (data.resources as TopicResource[]) ?? [],
    contentHtml,
  };
}

export function getTopicQuiz(
  roadmapSlug: string,
  topicSlug: string
): QuizQuestion[] {
  const filePath = path.join(
    ROADMAPS_DIR,
    roadmapSlug,
    "topics",
    `${topicSlug}.quiz.json`
  );
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as QuizQuestion[];
}

export function getBlogSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((entry) => entry.endsWith(".md"))
    .map((entry) => entry.replace(/\.md$/, ""));
}

export async function getBlogPost(slug: string): Promise<BlogPost> {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const contentHtml = await markdownToHtml(content);

  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    tags: (data.tags as string[]) ?? [],
    contentHtml,
  };
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const posts = await Promise.all(getBlogSlugs().map(getBlogPost));
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}
