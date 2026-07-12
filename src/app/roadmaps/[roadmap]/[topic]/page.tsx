import { getAllRoadmaps, getRoadmapMeta, getTopic, getTopicQuiz } from "@/lib/content";
import { TrackView } from "@/components/track-view";
import { CodeHighlighter } from "@/components/code-highlighter";
import { QuizForm } from "@/components/quiz-form";
import { RoadmapSidebar } from "@/components/roadmap-sidebar";

export function generateStaticParams() {
  return getAllRoadmaps().flatMap((roadmap) =>
    roadmap.topics.map((topic) => ({ roadmap: roadmap.slug, topic }))
  );
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ roadmap: string; topic: string }>;
}) {
  const { roadmap: roadmapSlug, topic: topicSlug } = await params;
  const roadmap = getRoadmapMeta(roadmapSlug);
  const topic = await getTopic(roadmapSlug, topicSlug);
  const quiz = getTopicQuiz(roadmapSlug, topicSlug);
  const allTopics = await Promise.all(
    roadmap.topics.map((slug) => getTopic(roadmapSlug, slug))
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
      <TrackView
        event={{ type: "topic_view", roadmapId: roadmapSlug, topicId: topicSlug }}
      />

      <aside className="lg:sticky lg:top-24 lg:h-fit">
        <RoadmapSidebar
          roadmapSlug={roadmapSlug}
          roadmapTitle={roadmap.title}
          topics={allTopics}
          currentTopicSlug={topicSlug}
        />
      </aside>

      <div className="flex flex-col gap-8">
        <div>
          <p className="text-sm text-muted-foreground">{roadmap.title}</p>
          <h1 className="text-2xl font-bold">{topic.title}</h1>
        </div>

        <CodeHighlighter>
          <div
            className="prose max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: topic.contentHtml }}
          />
        </CodeHighlighter>

        {topic.resources.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold">Resources</h2>
            <ul className="mt-2 list-disc pl-5">
              {topic.resources.map((resource) => (
                <li key={resource.url}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    {resource.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <h2 className="text-lg font-semibold">Quiz</h2>
          <div className="mt-3">
            <QuizForm
              roadmapId={roadmapSlug}
              topicId={topicSlug}
              questions={quiz}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
