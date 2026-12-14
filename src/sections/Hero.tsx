import {
  ArrowUpRight,
  ChevronDown,
  Copy,
  FileText,
  Mail,
  MapPin,
  Share2,
} from "lucide-react";
import AmbientCanvas from "../components/AmbientCanvas";
import { GithubIcon, LinkedinIcon } from "../components/ui";
import { education, profile } from "../data";

interface HeroProps {
  theme: "dark" | "light";
  onOpenResume: () => void;
  onCopy: (text: string, label: string) => void;
  onShare: () => void;
}

const stackTags = ["React", "Node.js", "MongoDB", "Java", "DSA", "GCP"];

export default function Hero({
  theme,
  onOpenResume,
  onCopy,
  onShare,
}: HeroProps) {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div className="absolute inset-0" aria-hidden="true">
        <AmbientCanvas theme={theme} />
        <div className="soft-grid-bg absolute inset-0" />
        <div className="aurora -left-28 -top-32 h-[32rem] w-[32rem] bg-[var(--sage-soft)]" />
        <div className="aurora -right-32 top-1/4 h-[30rem] w-[30rem] bg-[var(--sage-soft)] [animation-delay:-4s]" />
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
                <span className="h-px w-9 bg-[var(--sage)]" />
                <span>Software Developer · India</span>
                <span className="ml-auto hidden border-l border-[var(--border)] pl-3 text-[9px] tracking-[0.18em] sm:inline">
                  PORTFOLIO / 2026
                </span>
              </div>

              <h1 className="hero-name mt-5 font-display text-[clamp(3rem,7.1vw,6.4rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
                <span className="block text-[var(--text-primary)]">Lakshya</span>
                <span className="text-gradient-warm block pb-2">Jadon.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
                I’m a BCA student building web apps and doing freelance work for small businesses.
              </p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text-muted)] sm:text-[15px]">
                My client work has included Excel sheets, presentations, graphic design, basic web pages, and related online services.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="primary-button inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <FileText size={17} />
                  View résumé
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

          <div className="relative mx-auto w-full max-w-[440px] lg:mx-0">
              <div className="surface-card hero-dossier rounded-3xl p-5 sm:p-7">
                <div className="relative z-10">
                  <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Profile
                    </p>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div>
                        <img
                          src={profile.avatar}
                          alt={profile.name}
                          width={60}
                          height={60}
                          className="h-15 w-15 rounded-2xl border border-[var(--border-strong)] object-cover"
                        />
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

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-4">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Academic Standing
                      </p>
                      <p className="mt-2 font-display text-3xl font-semibold text-[var(--sage)]">
                        {education.cgpa} <span className="text-xs font-normal text-[var(--text-muted)]">/ 10</span>
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--text-muted)]">Current CGPA</p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-4">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Freelance Work
                      </p>
                      <p className="mt-2 font-display text-2xl font-semibold text-[var(--sage)]">
                        2021–2026
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--text-muted)]">Client projects</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Core Stack
                      </p>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2 border-t border-[var(--border)] pt-5">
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
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] py-2.5 text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <LinkedinIcon size={14} /> LinkedIn
                    </a>
                  </div>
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
      </div>
    </section>
  );
}