import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  CloudSun,
  Copy,
  FileText,
  Mail,
  MapPin,
  Share2,
  Sparkles,
} from "lucide-react";
import AmbientCanvas from "../components/AmbientCanvas";
import TiltCard from "../components/TiltCard";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "../components/ui";
import { marqueeItems, profile, roles } from "../data";
import type { WeatherSignal } from "../hooks/useLiveSignals";

interface HeroProps {
  theme: "dark" | "light";
  istTime: string;
  isActiveHours: boolean;
  weather: WeatherSignal | null;
  onOpenResume: () => void;
  onCopy: (text: string, label: string) => void;
  onShare: () => void;
}

function RotatingRole() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIdx((current) => (current + 1) % roles.length), 2700);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex h-[1.5em] items-center overflow-hidden align-bottom">
      <span key={idx} className="animate-word-swap font-medium text-[var(--sage)]">
        {roles[idx]}
      </span>
    </span>
  );
}

const stackTags = [
  { label: "React", color: "var(--cyan)" },
  { label: "Node.js", color: "var(--sage)" },
  { label: "MongoDB", color: "var(--sage)" },
  { label: "Java", color: "var(--coral)" },
  { label: "DSA", color: "var(--iris)" },
  { label: "GCP", color: "var(--amber)" },
];

export default function Hero({
  theme,
  istTime,
  isActiveHours,
  weather,
  onOpenResume,
  onCopy,
  onShare,
}: HeroProps) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      scene.style.transform = `rotateX(${y * -5}deg) rotateY(${x * 7}deg)`;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div className="absolute inset-0" aria-hidden="true">
        <AmbientCanvas theme={theme} />
        <div className="soft-grid-bg absolute inset-0" />
        <div className="aurora -left-28 -top-32 h-[32rem] w-[32rem] bg-[var(--iris-soft)]" />
        <div className="aurora -right-32 top-1/4 h-[30rem] w-[30rem] bg-[var(--sage-soft)] [animation-delay:-4s]" />
        <div className="aurora bottom-0 left-1/3 h-[24rem] w-[24rem] bg-[var(--coral-soft)] [animation-delay:-8s]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="hero-perspective">
            <div className="animate-panel-enter">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[11px] shadow-lg backdrop-blur-xl sm:px-4">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--sage)] animate-pulse-soft" />
                <span className="font-semibold text-[var(--text-primary)]">
                  Available for opportunities
                </span>
                <span className="hidden text-[var(--text-muted)] sm:inline">·</span>
                <span className="hidden font-mono text-[10px] text-[var(--text-muted)] sm:inline">
                  Remote · Hybrid · Relocation
                </span>
              </div>

              <div className="mt-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-[var(--text-muted)]">
                <span className="h-px w-9 bg-[var(--iris)]" />
                <span>Software Developer · India</span>
                <span className="ml-auto hidden border-l border-[var(--border)] pl-3 text-[9px] tracking-[0.18em] sm:inline">
                  PORTFOLIO / 2026
                </span>
              </div>

              <h1 className="hero-name mt-5 font-display text-[clamp(3rem,7.1vw,6.4rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
                <span className="block text-[var(--text-primary)]">Lakshya</span>
                <span className="text-gradient-warm text-glow block pb-2">Jadon.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
                I turn ideas into <span className="font-semibold text-[var(--text-primary)]">thoughtful web experiences</span> — currently building <RotatingRole /><span className="terminal-cursor" aria-hidden="true" />
              </p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text-muted)] sm:text-[15px]">
                BCA undergraduate at Lovely Professional University with an 8.0 CGPA,
                4+ years of client delivery, and a strong foundation in MERN, Java & DSA.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="glow-button inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:-translate-y-1"
                >
                  <FileText size={17} />
                  View ATS Resume
                  <ArrowUpRight size={16} />
                </button>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
                >
                  <Mail size={16} className="text-[var(--sage)]" />
                  Let&apos;s Work Together
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(profile.email, "Email copied to clipboard")}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/75 px-4 py-3.5 font-mono text-xs text-[var(--text-secondary)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--iris)] hover:text-[var(--text-primary)]"
                >
                  <Copy size={14} className="text-[var(--iris)]" />
                  Copy Email
                </button>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[11px] text-[var(--text-muted)]">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--coral)]"
                >
                  <Mail size={13} className="text-[var(--coral)]" />
                  {profile.email}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={13} className="text-[var(--sage)]" />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>

          <div className="hero-perspective relative mx-auto w-full max-w-[440px] lg:mx-0">
            <div ref={sceneRef} className="hero-scene relative transition-transform duration-300 ease-out">
              <div className="orbit-ring -inset-5 hidden animate-spin-slow sm:block" aria-hidden="true">
                <span className="orbit-dot" />
              </div>
              <div className="orbit-ring -inset-10 hidden rotate-45 opacity-50 sm:block" aria-hidden="true" />

              <TiltCard className="surface-card hero-dossier rounded-[2rem] border-[var(--border-strong)] p-5 shadow-2xl sm:p-7">
                <div className="relative z-10">
                  <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[var(--coral)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--amber)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--sage)]" />
                    </div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                      LJ-01 / Developer Dossier
                    </p>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="relative">
                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[var(--iris)] to-[var(--sage)] opacity-70 blur-sm" />
                        <img
                          src={profile.avatar}
                          alt={profile.name}
                          width={60}
                          height={60}
                          className="relative h-15 w-15 rounded-2xl border-2 border-[var(--bg-solid)] object-cover"
                        />
                        <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-[3px] border-[var(--bg-solid)] bg-[var(--sage)]" />
                      </div>
                      <div>
                        <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                          {profile.name}
                        </h2>
                        <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          @{profile.githubHandle} · LPU BCA
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onShare}
                      aria-label="Share portfolio link"
                      title="Share portfolio"
                      className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-all hover:rotate-6 hover:border-[var(--iris)] hover:text-[var(--iris)]"
                    >
                      <Share2 size={16} />
                    </button>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-4 py-3 font-mono text-[10px] text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} className="text-[var(--sage)]" />
                      {istTime ? `${istTime} IST` : "IST (UTC+5:30)"}
                    </span>
                    <span className={isActiveHours ? "text-[var(--sage)]" : "text-[var(--text-muted)]"}>
                      {isActiveHours ? "● Active now" : "Replies within 12h"}
                    </span>
                    {weather && (
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        <CloudSun size={13} className="text-[var(--amber)]" />
                        {weather.tempC}°C · {weather.label}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="group rounded-2xl border border-[var(--border)] bg-[var(--sage-soft)]/50 p-4 transition-transform duration-300 hover:-translate-y-1">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Academic Standing
                      </p>
                      <p className="mt-2 font-display text-3xl font-semibold text-[var(--sage)]">
                        8.0 <span className="text-xs font-normal text-[var(--text-muted)]">/ 10</span>
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--text-muted)]">Current CGPA</p>
                    </div>
                    <div className="group rounded-2xl border border-[var(--border)] bg-[var(--coral-soft)]/50 p-4 transition-transform duration-300 hover:-translate-y-1">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Client Delivery
                      </p>
                      <p className="mt-2 font-display text-3xl font-semibold text-[var(--coral)]">
                        4+ <span className="text-xs font-normal text-[var(--text-muted)]">yrs</span>
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--text-muted)]">Freelance</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Core Stack
                      </p>
                      <Sparkles size={13} className="text-[var(--amber)]" />
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {stackTags.map((tag) => (
                        <span
                          key={tag.label}
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 font-mono text-[10px] font-medium transition-transform hover:-translate-y-0.5"
                          style={{ color: tag.color }}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-5">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] py-2.5 text-[11px] font-semibold text-[var(--text-secondary)] transition-all hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                    >
                      <GithubIcon size={14} /> GitHub
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] py-2.5 text-[11px] font-semibold text-[var(--text-secondary)] transition-all hover:border-[var(--iris)] hover:text-[var(--iris)]"
                    >
                      <LinkedinIcon size={14} /> LinkedIn
                    </a>
                    <a
                      href={profile.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] py-2.5 text-[11px] font-semibold text-[var(--text-secondary)] transition-all hover:border-[var(--coral)] hover:text-[var(--coral)]"
                    >
                      <InstagramIcon size={14} /> Social
                    </a>
                  </div>
                </div>
              </TiltCard>

              <div className="absolute -right-4 -top-8 hidden animate-float-slow rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 shadow-xl backdrop-blur-xl sm:block">
                <p className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-muted)]">Focus</p>
                <p className="mt-1 font-display text-sm font-semibold text-[var(--sage)]">MERN + DSA</p>
              </div>
              <div className="absolute -bottom-6 -left-6 hidden animate-float-slow rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 shadow-xl backdrop-blur-xl [animation-delay:-3s] sm:block">
                <p className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-muted)]">Based in</p>
                <p className="mt-1 font-display text-sm font-semibold text-[var(--coral)]">Aligarh, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <div className="flex justify-center pb-5">
          <a
            href="#about"
            aria-label="Scroll to overview"
            className="flex flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            Scroll to explore
            <ChevronDown size={15} className="animate-scroll-bob" />
          </a>
        </div>
        <div className="overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)]/65 py-3.5 backdrop-blur-xl">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((duplicate) => (
              <div key={duplicate} className="flex shrink-0">
                {marqueeItems.map((item, index) => {
                  const colors = ["var(--coral)", "var(--sage)", "var(--iris)", "var(--amber)"];
                  return (
                    <span
                      key={`${duplicate}-${item}`}
                      className="flex items-center gap-5 px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                    >
                      {item}
                      <span
                        className="h-1.5 w-1.5 rounded-full shadow-[0_0_10px_currentColor]"
                        style={{ backgroundColor: colors[index % colors.length], color: colors[index % colors.length] }}
                        aria-hidden="true"
                      />
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}