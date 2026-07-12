import { getBlogSlugs, getBlogPost } from "@/lib/content";
import { TrackView } from "@/components/track-view";
import { CodeHighlighter } from "@/components/code-highlighter";

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <TrackView event={{ type: "blog_read", postId: slug }} />
      <div>
        <p className="text-sm text-muted-foreground">{post.date}</p>
        <h1 className="text-3xl font-bold tracking-tight">{post.title}</h1>
      </div>
      <CodeHighlighter>
        <div
          className="prose max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </CodeHighlighter>
    </div>
  );
}
