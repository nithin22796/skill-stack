import Link from "next/link";
import { Map } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllRoadmaps } from "@/lib/content";

export default function RoadmapsPage() {
  const roadmaps = getAllRoadmaps();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Roadmaps</h1>
        <p className="mt-2 text-muted-foreground">
          Pick a technology and work through it in order.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {roadmaps.map((roadmap) => (
          <Link key={roadmap.slug} href={`/roadmaps/${roadmap.slug}`}>
            <Card className="h-full transition-colors hover:border-primary">
              <CardHeader>
                <Map className="size-6 text-primary" />
                <CardTitle className="mt-2">{roadmap.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p className="text-sm text-muted-foreground">
                  {roadmap.description}
                </p>
                <Badge variant="secondary" className="w-fit">
                  {roadmap.topics.length} topics
                </Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
