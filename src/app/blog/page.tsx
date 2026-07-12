import Link from "next/link";
import { Newspaper } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllBlogPosts } from "@/lib/content";

export default async function BlogListPage() {
  const posts = await getAllBlogPosts();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
        <p className="mt-2 text-muted-foreground">
          Notes and write-ups, independent of any roadmap.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card className="transition-colors hover:border-primary">
              <CardHeader className="flex flex-row items-start gap-3 space-y-0">
                <Newspaper className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <CardTitle>{post.title}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {post.date}
                  </p>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
