import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllRoadmaps } from "@/lib/content";

export default function RoadmapsPage() {
  const roadmaps = getAllRoadmaps();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Roadmaps</h1>
      <div className="flex flex-col gap-4">
        {roadmaps.map((roadmap) => (
          <Link key={roadmap.slug} href={`/roadmaps/${roadmap.slug}`}>
            <Card className="transition-colors hover:border-primary">
              <CardHeader>
                <CardTitle>{roadmap.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{roadmap.description}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {roadmap.topics.length} topics
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
