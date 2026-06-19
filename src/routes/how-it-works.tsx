import { createFileRoute } from "@tanstack/react-router";
import { VideoBackgroundPage, HERO_VIDEO } from "@/components/site-chrome";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — Mindloop" },
      { name: "description", content: "How Mindloop curates, distributes, and grows newsletters built for depth — from subscription to community." },
      { property: "og:title", content: "How It Works — Mindloop" },
      { property: "og:description", content: "From subscription to community: the Mindloop loop, explained." },
    ],
  }),
  component: HowItWorks,
});

function HowItWorks() {
  return (
    <VideoBackgroundPage
      videoSrc={HERO_VIDEO}
      eyebrow="HOW IT WORKS"
      title={<>The <span className="font-serif italic font-normal">loop</span>, explained</>}
      subtitle="Mindloop isn't another feed. It's a quiet system that connects readers, writers, and ideas — one careful step at a time."
      sections={[
        { heading: "Subscribe to what matters", body: "Pick a handful of voices worth your morning. We never inject promoted noise — your feed is exactly what you opted into." },
        { heading: "Read, react, return", body: "Each piece lives in a clean reading view with inline discussion. Conversations belong next to the writing, not buried in comments." },
        { heading: "Writers get the room", body: "A simple editor, honest analytics, and distribution that respects the reader. No SEO games, no engagement bait." },
        { heading: "The loop closes", body: "Reader insight reaches the writer. Writer updates reach the reader. The cycle compounds into something that actually feels like a relationship." },
      ]}
      ctaLabel="Join the loop"
    />
  );
}