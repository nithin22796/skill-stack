import Link from "next/link";
import { Map, ListChecks, PenLine, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllRoadmaps } from "@/lib/content";

const FEATURES = [
  {
    icon: Map,
    title: "Ordered roadmaps",
    description:
      "Every technology is broken into a clear, linear path — no guessing what to learn next.",
  },
  {
    icon: ListChecks,
    title: "Quiz every topic",
    description:
      "Check your understanding immediately with a short quiz at the end of each topic.",
  },
  {
    icon: PenLine,
    title: "No accounts needed",
    description:
      "Progress lives in your browser. Download it to a file, bring it back anytime.",
  },
];

export default function HomePage() {
  const roadmaps = getAllRoadmaps();

  return (
    <div className="flex flex-col gap-16">
      <section className="relative flex flex-col items-start gap-6 overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-transparent to-transparent px-8 py-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Learn technologies,
          <br />
          <span className="text-primary">one topic at a time.</span>
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Skill Stack is a set of structured roadmaps with curated resources and
          quizzes for each topic — plus a running blog of things worth writing
          about along the way.
        </p>
        <div className="flex gap-3">
          <Link
            href="/roadmaps"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Browse roadmaps
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/blog"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Read the blog
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <feature.icon className="size-6 text-primary" />
              <CardTitle className="mt-2">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      {roadmaps.length > 0 && (
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Start a roadmap</h2>
            <Link
              href="/roadmaps"
              className="text-sm text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {roadmaps.slice(0, 4).map((roadmap) => (
              <Link key={roadmap.slug} href={`/roadmaps/${roadmap.slug}`}>
                <Card className="h-full transition-colors hover:border-primary">
                  <CardHeader>
                    <CardTitle>{roadmap.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {roadmap.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
