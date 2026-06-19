import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

export const HERO_VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4";
export const MISSION_VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4";
export const SOLUTION_VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4";
export const CTA_HLS = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

export const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export function Logo({ size = "sm" }: { size?: "sm" | "lg" }) {
  const outer = size === "lg" ? "w-10 h-10" : "w-7 h-7";
  const inner = size === "lg" ? "w-5 h-5" : "w-3 h-3";
  return (
    <div className={`${outer} rounded-full border-2 border-foreground/60 flex items-center justify-center`}>
      <div className={`${inner} rounded-full border border-foreground/60`} />
    </div>
  );
}

const NAV_LINKS = [
  { label: "Home", to: "/" as const },
  { label: "How It Works", to: "/how-it-works" as const },
  { label: "Philosophy", to: "/philosophy" as const },
  { label: "Use Cases", to: "/use-cases" as const },
];

export function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 px-8 md:px-28 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="font-bold text-foreground tracking-tight">Mindloop</span>
        </Link>
        <div className="hidden md:flex items-center gap-3 text-sm">
          {NAV_LINKS.map((l, i) => (
            <span key={l.label} className="flex items-center gap-3">
              <Link
                to={l.to}
                className="text-muted-foreground hover:text-foreground transition-colors"
                activeProps={{ className: "text-foreground" }}
                activeOptions={{ exact: true }}
              >
                {l.label}
              </Link>
              {i < NAV_LINKS.length - 1 && <span className="text-muted-foreground/50">•</span>}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {[Instagram, Linkedin, Twitter].map((Icon, i) => (
          <a key={i} href="#" className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-foreground transition-colors">
            <Icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 py-12 px-8 md:px-28 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border/30 bg-background">
      <p className="text-muted-foreground text-sm">© 2026 Mindloop. All rights reserved.</p>
      <div className="flex items-center gap-6 text-sm">
        {["Privacy", "Terms", "Contact"].map((l) => (
          <a key={l} href="#" className="text-muted-foreground hover:text-foreground transition-colors">{l}</a>
        ))}
      </div>
    </footer>
  );
}

type VideoPageProps = {
  videoSrc: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  sections: { heading: string; body: string }[];
  ctaLabel?: string;
};

export function VideoBackgroundPage({ videoSrc, eyebrow, title, subtitle, sections, ctaLabel = "Subscribe" }: VideoPageProps) {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Fixed blurred video backdrop */}
      <div className="fixed inset-0 z-0">
        <video
          src={videoSrc}
          autoPlay loop muted playsInline
          className="w-full h-full object-cover scale-110"
          style={{ filter: "blur(14px) brightness(0.55) saturate(0.9)" }}
        />
        <div className="absolute inset-0 bg-background/55" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
      </div>

      <Navbar />

      <section className="relative z-10 px-6 md:px-12 pt-40 md:pt-52 pb-24 md:pb-32 max-w-5xl mx-auto text-center">
        <motion.p {...fadeUp(0)} className="text-xs tracking-[3px] uppercase text-muted-foreground">
          {eyebrow}
        </motion.p>
        <motion.h1
          {...fadeUp(0.05)}
          className="mt-6 text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px]"
        >
          {title}
        </motion.h1>
        <motion.p
          {...fadeUp(0.15)}
          className="mt-8 text-lg max-w-2xl mx-auto"
          style={{ color: "hsl(var(--hero-subtitle))" }}
        >
          {subtitle}
        </motion.p>
      </section>

      <section className="relative z-10 px-6 md:px-12 pb-32 md:pb-44 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {sections.map((s, i) => (
            <motion.div
              key={s.heading}
              {...fadeUp(0.05 * i)}
              className="liquid-glass rounded-2xl p-8 md:p-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs tracking-[2px] text-muted-foreground">0{i + 1}</span>
                <span className="h-px flex-1 bg-border/50" />
              </div>
              <h3 className="text-2xl md:text-3xl font-medium tracking-[-0.5px]">{s.heading}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...fadeUp(0.1)} className="mt-20 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-foreground text-background rounded-full px-8 py-3.5 text-sm font-semibold"
          >
            {ctaLabel}
          </motion.button>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}