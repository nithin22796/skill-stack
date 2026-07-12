import { getAllRoadmaps, getRoadmapMeta, getTopic } from "@/lib/content";
import { TrackView } from "@/components/track-view";
import { RoadmapTopicList } from "./roadmap-topic-list";

export function generateStaticParams() {
  return getAllRoadmaps().map((roadmap) => ({ roadmap: roadmap.slug }));
}

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ roadmap: string }>;
}) {
  const { roadmap: roadmapSlug } = await params;
  const roadmap = getRoadmapMeta(roadmapSlug);
  const topics = await Promise.all(
    roadmap.topics.map((topicSlug) => getTopic(roadmapSlug, topicSlug))
  );

  return (
    <div className="flex flex-col gap-6">
      <TrackView event={{ type: "roadmap_view", roadmapId: roadmapSlug }} />
      <div>
        <h1 className="text-2xl font-bold">{roadmap.title}</h1>
        <p className="mt-2 text-muted-foreground">{roadmap.description}</p>
      </div>
      <RoadmapTopicList roadmapSlug={roadmapSlug} topics={topics} />
    </div>
  );
}
