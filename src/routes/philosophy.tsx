import { createFileRoute } from "@tanstack/react-router";
import { VideoBackgroundPage, MISSION_VIDEO } from "@/components/site-chrome";

export const Route = createFileRoute("/philosophy")({
  head: () => ({
    meta: [
      { title: "Philosophy — Mindloop" },
      { name: "description", content: "Why Mindloop exists: depth over dopamine, attention over algorithms, and the long quiet work of paying attention." },
      { property: "og:title", content: "Philosophy — Mindloop" },
      { property: "og:description", content: "Depth over dopamine. Attention over algorithms." },
    ],
  }),
  component: Philosophy,
});

function Philosophy() {
  return (
    <VideoBackgroundPage
      videoSrc={MISSION_VIDEO}
      eyebrow="PHILOSOPHY"
      title={<>Depth over <span className="font-serif italic font-normal">dopamine</span></>}
      subtitle="We believe the internet got faster but not wiser. Mindloop is built around a different set of defaults — slower, quieter, and more honest about what attention is worth."
      sections={[
        { heading: "Attention is a gift", body: "We treat every minute a reader spends here as borrowed time. The interface earns it back, or it gets out of the way." },
        { heading: "Algorithms serve people", body: "No engagement maximization, no rage-bait amplification. Our ranking is boring on purpose — and that's the point." },
        { heading: "Writers own the relationship", body: "Subscribers are not a platform asset. They belong to the writer, exportable any time, no lock-in." },
        { heading: "Less, but better", body: "We'd rather ship one feature that lasts a decade than five that chase a quarter. Restraint is a feature." },
      ]}
      ctaLabel="Read the manifesto"
    />
  );
}