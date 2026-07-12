import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Skill Stack</h1>
        <p className="mt-2 text-muted-foreground">
          Structured roadmaps for learning technologies, one topic at a time —
          each with a quick quiz and curated resources. Plus a running blog.
          No accounts: your progress lives in your browser and can be
          downloaded to a file any time.
        </p>
      </div>
      <div className="flex gap-3">
        <Link href="/roadmaps" className={buttonVariants({ variant: "default" })}>
          Browse roadmaps
        </Link>
        <Link href="/blog" className={buttonVariants({ variant: "outline" })}>
          Read the blog
        </Link>
      </div>
    </div>
  );
}
