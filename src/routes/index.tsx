import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Hls from "hls.js";
import avatar1 from "@/assets/avatar-1.png";
import avatar2 from "@/assets/avatar-2.png";
import avatar3 from "@/assets/avatar-3.png";
import {
  Navbar,
  Footer,
  Logo,
  fadeUp,
  HERO_VIDEO,
  MISSION_VIDEO,
  SOLUTION_VIDEO,
  CTA_HLS,
} from "@/components/site-chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mindloop — Get Inspired with Us" },
      { name: "description", content: "Join Mindloop's feed for meaningful updates, news around technology, and a shared journey toward depth and direction." },
      { property: "og:title", content: "Mindloop — Get Inspired with Us" },
      { property: "og:description", content: "A newsletter platform where curiosity meets clarity." },
    ],
  }),
  component: Index,
});

function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <video
        src={HERO_VIDEO}
        autoPlay loop muted playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-background to-transparent z-[1]" />
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-28 md:pt-32 pb-24">
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-8">
          <div className="flex -space-x-2">
            {[avatar1, avatar2, avatar3].map((a, i) => (
              <img key={i} src={a} alt="" className="w-8 h-8 rounded-full border-2 border-background object-cover" />
            ))}
          </div>
          <span className="text-muted-foreground text-sm">7,000+ people already subscribed</span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] max-w-5xl"
        >
          Get <span className="font-serif italic font-normal">Inspired</span> with Us
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="mt-8 text-lg max-w-2xl"
          style={{ color: "hsl(var(--hero-subtitle))" }}
        >
          Join our feed for meaningful updates, news around technology and a shared journey toward depth and direction.
        </motion.p>

        <motion.form
          {...fadeUp(0.3)}
          onSubmit={(e) => e.preventDefault()}
          className="liquid-glass rounded-full p-2 mt-10 w-full max-w-lg flex items-center gap-2"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground px-5 py-2 text-sm"
          />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-foreground text-background rounded-full px-8 py-3 text-xs font-semibold tracking-[2px]"
          >
            SUBSCRIBE
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

function SearchSection() {
  const platforms = [
    { icon: "/chatgpt-icon.png", name: "ChatGPT", desc: "Conversational AI that's reshaping how people ask, learn, and discover." },
    { icon: "/perplexity-icon.png", name: "Perplexity", desc: "Answer engines that cite sources and surface the work behind every claim." },
    { icon: "/gemini-icon.png", name: "Google AI", desc: "AI Overviews are now the first thing readers see before any blue link." },
  ];
  return (
    <section className="px-6 md:px-12 pt-52 md:pt-64 pb-6 md:pb-9 text-center">
      <motion.h2 {...fadeUp(0)} className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] max-w-5xl mx-auto">
        Search has <span className="font-serif italic font-normal">changed.</span> Have you?
      </motion.h2>
      <motion.p {...fadeUp(0.1)} className="text-muted-foreground text-lg max-w-2xl mx-auto mt-8 mb-24">
        The way people discover writing has fundamentally shifted. The question isn't whether to adapt — it's how soon.
      </motion.p>
      <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20 max-w-5xl mx-auto">
        {platforms.map((p, i) => (
          <motion.div key={p.name} {...fadeUp(0.1 * i)} className="flex flex-col items-center">
            <img src={p.icon} alt={p.name} width={200} height={200} loading="lazy" className="w-[200px] h-[200px] object-contain" />
            <h3 className="font-semibold text-base mt-4">{p.name}</h3>
            <p className="text-muted-foreground text-sm mt-2 max-w-xs">{p.desc}</p>
          </motion.div>
        ))}
      </div>
      <motion.p {...fadeUp(0)} className="text-muted-foreground text-sm">
        If you don't answer the questions, someone else will.
      </motion.p>
    </section>
  );
}

function ScrollWord({ children, progress, range }: { children: React.ReactNode; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">{children}</motion.span>;
}

function MissionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.4"] });

  const p1 = "We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having.".split(" ");
  const p2 = "A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved.".split(" ");
  const highlights = new Set(["curiosity", "meets", "clarity"]);

  const total = p1.length + p2.length;

  return (
    <section className="pt-0 pb-32 md:pb-44 px-6 md:px-12">
      <div className="max-w-3xl mx-auto flex justify-center">
        <video
          src={MISSION_VIDEO}
          autoPlay loop muted playsInline
          className="w-full max-w-[800px] aspect-square object-cover rounded-2xl"
        />
      </div>
      <div ref={ref} className="max-w-5xl mx-auto mt-16 md:mt-24">
        <p className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-[1.2]">
          {p1.map((w, i) => {
            const start = i / total;
            const end = (i + 1) / total;
            const clean = w.replace(/[^a-zA-Z]/g, "").toLowerCase();
            const highlight = highlights.has(clean);
            return (
              <ScrollWord key={i} progress={scrollYProgress} range={[start, end]}>
                <span style={{ color: highlight ? "hsl(var(--foreground))" : "hsl(var(--hero-subtitle))" }}>{w}</span>
              </ScrollWord>
            );
          })}
        </p>
        <p className="text-xl md:text-2xl lg:text-3xl font-medium mt-10 leading-[1.3]">
          {p2.map((w, i) => {
            const idx = p1.length + i;
            const start = idx / total;
            const end = (idx + 1) / total;
            return (
              <ScrollWord key={i} progress={scrollYProgress} range={[start, end]}>
                <span style={{ color: "hsl(var(--hero-subtitle))" }}>{w}</span>
              </ScrollWord>
            );
          })}
        </p>
      </div>
    </section>
  );
}

function SolutionSection() {
  const features = [
    { title: "Curated Feed", desc: "An algorithm tuned for depth, not dopamine. Surfacing writing that earns your time." },
    { title: "Writer Tools", desc: "A clean editor, real analytics, and distribution built for modern publishing." },
    { title: "Community", desc: "Conversations alongside the writing — readers and writers in the same room." },
    { title: "Distribution", desc: "Reach where it matters. Email, web, syndication, and the open social web." },
  ];
  return (
    <section className="py-32 md:py-44 px-6 md:px-12 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <motion.p {...fadeUp(0)} className="text-xs tracking-[3px] uppercase text-muted-foreground">SOLUTION</motion.p>
        <motion.h2 {...fadeUp(0.05)} className="text-4xl md:text-6xl font-medium tracking-[-1px] mt-4 max-w-3xl">
          The platform for <span className="font-serif italic font-normal">meaningful</span> content
        </motion.h2>
        <motion.div {...fadeUp(0.1)} className="mt-16">
          <video
            src={SOLUTION_VIDEO}
            autoPlay loop muted playsInline
            className="w-full rounded-2xl aspect-[3/1] object-cover"
          />
        </motion.div>
        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {features.map((f, i) => (
            <motion.div key={f.title} {...fadeUp(0.05 * i)}>
              <h3 className="font-semibold text-base">{f.title}</h3>
              <p className="text-muted-foreground text-sm mt-2">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(CTA_HLS);
      hls.attachMedia(v);
      return () => hls.destroy();
    } else if (v.canPlayType("application/vnd.apple.mpegurl")) {
      v.src = CTA_HLS;
    }
  }, []);

  return (
    <section className="relative py-32 md:py-44 px-6 md:px-12 border-t border-border/30 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay loop muted playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-background/45 z-[1]" />
      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <motion.div {...fadeUp(0)}><Logo size="lg" /></motion.div>
        <motion.h2 {...fadeUp(0.05)} className="text-4xl md:text-6xl font-medium tracking-[-1px] mt-8">
          Start Your <span className="font-serif italic font-normal">Journey</span>
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="text-muted-foreground text-lg mt-6 max-w-xl">
          Whether you're here to read or to write, Mindloop is built for the long, quiet work of paying attention.
        </motion.p>
        <motion.div {...fadeUp(0.15)} className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="bg-foreground text-background rounded-lg px-8 py-3.5 text-sm font-semibold">
            Subscribe Now
          </motion.button>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="liquid-glass rounded-lg px-8 py-3.5 text-sm font-semibold text-foreground">
            Start Writing
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <Navbar />
      <Hero />
      <SearchSection />
      <MissionSection />
      <SolutionSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
