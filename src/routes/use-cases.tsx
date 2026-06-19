import { createFileRoute } from "@tanstack/react-router";
import { VideoBackgroundPage, SOLUTION_VIDEO } from "@/components/site-chrome";

export const Route = createFileRoute("/use-cases")({
  head: () => ({
    meta: [
      { title: "Use Cases — Mindloop" },
      { name: "description", content: "From independent writers to research teams, see how Mindloop turns a newsletter into a long-running conversation." },
      { property: "og:title", content: "Use Cases — Mindloop" },
      { property: "og:description", content: "Independent writers, studios, and teams using Mindloop in the wild." },
    ],
  }),
  component: UseCases,
});

function UseCases() {
  return (
    <VideoBackgroundPage
      videoSrc={SOLUTION_VIDEO}
      eyebrow="USE CASES"
      title={<>Built for the <span className="font-serif italic font-normal">careful</span> writers</>}
      subtitle="Whether you're an essayist, a research lead, or a studio of three, Mindloop scales down to one person and up to a team without changing what it feels like to use."
      sections={[
        { heading: "Independent writers", body: "Ship a weekly essay, see who's actually reading, and grow a paid base without renting your audience from a social platform." },
        { heading: "Research teams", body: "Publish memos and field notes to a private list. Threaded reactions keep the discussion in one place, not scattered across Slack." },
        { heading: "Design studios", body: "Quarterly process letters, project case studies, and a long-form home for the work that doesn't fit on a portfolio grid." },
        { heading: "Communities of practice", body: "A shared feed for a small profession — curated by humans, contributed to by members, free of the usual platform incentives." },
      ]}
      ctaLabel="Start your space"
    />
  );
}