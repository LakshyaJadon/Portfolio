import {
  ArrowUpRight,
  Compass,
  FolderGit2,
  GitFork,
  Globe2,
  Rocket,
  Star,
} from "lucide-react";
import { GithubIcon, Reveal, SectionHeader } from "../components/ui";
import { education, profile, summary } from "../data";
import type { GithubProfileData, GithubRepo } from "../hooks/useLiveSignals";

interface AboutProps {
  github: GithubProfileData;
  repos: GithubRepo[];
  ghStatus: "loading" | "live" | "cached" | "fallback";
}

const pillars = [
  {
    icon: Rocket,
    title: "Reliable Execution",
    tone: "coral",
    text: "Freelance client work has included spreadsheets, presentations, graphic design, and basic web pages.",
  },
  {
    icon: Compass,
    title: "Fundamentals First",
    tone: "sage",
    text: "C, Java, DBMS, and Data Structures & Algorithms provide a durable engineering core before reaching for abstractions.",
  },
  {
    icon: Globe2,
    title: "Learning in Public",
    tone: "iris",
    text: "Google Cloud Arcade skill labs and global open-source cohorts keep my workflow grounded in collaborative standards.",
  },
] as const;

export default function About({ github, repos, ghStatus }: AboutProps) {
  return (
    <section id="about" className="relative py-20 sm:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="01 · Overview"
            title="About me"
            accent="sage"
            subtitle="A short overview of my studies, freelance work, and public GitHub profile."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Reveal>
            <div className="surface-card rounded-3xl p-5 sm:p-6">
              <p className="font-display text-3xl font-bold text-[var(--sage)]">
                {education.cgpa} <span className="text-sm font-normal text-[var(--text-secondary)]">/ 10</span>
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Current CGPA · LPU BCA
              </p>
            </div>
          </Reveal>
          <Reveal delay={70}>
            <div className="surface-card rounded-3xl p-5 sm:p-6">
              <p className="font-display text-3xl font-bold text-[var(--coral)]">2021–2026</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Freelance client work
              </p>
            </div>
          </Reveal>
        </div>

        {/* Summary + Live GitHub API */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal delay={90}>
            <div className="surface-card rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between">
              <p className="text-lg sm:text-xl font-medium leading-relaxed text-[var(--text-primary)]">
                {summary}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {pillars.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-4 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `var(--${p.tone}-soft)`,
                        color: `var(--${p.tone})`,
                      }}
                    >
                      <p.icon size={16} />
                    </span>
                    <h3 className="mt-3 font-display text-sm font-bold text-[var(--text-primary)]">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {p.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Live GitHub Profile Card */}
          <Reveal delay={150}>
            <article className="surface-card rounded-3xl p-6 sm:p-7 h-full flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--sage-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--sage)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage)]" />
                  Public GitHub profile · {ghStatus === "live" || ghStatus === "cached" ? "Live" : "Profile"}
                </span>
                <GithubIcon size={17} className="text-[var(--text-muted)]" />
              </div>

              <div className="mt-5 flex items-center gap-3.5">
                <img
                  src={github.avatar_url || profile.avatar}
                  alt={github.name || profile.name}
                  width={52}
                  height={52}
                  className="h-13 w-13 rounded-2xl border border-[var(--border-strong)] object-cover"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    @{github.login}
                  </h3>
                  {(ghStatus === "live" || ghStatus === "cached") && (
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      {github.public_repos} public repo{github.public_repos === 1 ? "" : "s"} ·{" "}
                      {github.followers} followers
                    </p>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {github.bio || profile.bio}
              </p>

              <div className="mt-5 space-y-2.5 flex-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Public Repositories
                </p>
                {repos.length > 0 ? (
                  repos.slice(0, 2).map((r) => (
                    <a
                      key={r.id}
                      href={r.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-3.5 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-primary)] truncate">
                          <FolderGit2 size={13} className="text-[var(--coral)] shrink-0" />
                          {r.name}
                        </p>
                        {r.description && (
                          <p className="mt-1 text-xs text-[var(--text-muted)] line-clamp-1">
                            {r.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                        <span className="inline-flex items-center gap-0.5">
                          <Star size={11} /> {r.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-0.5">
                          <GitFork size={11} /> {r.forks_count}
                        </span>
                      </div>
                    </a>
                  ))
                ) : (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-3.5 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  >
                    <span className="font-mono">{profile.githubHandle}/LakshyaJadon</span>
                    <ArrowUpRight size={14} className="text-[var(--coral)]" />
                  </a>
                )}
              </div>

              <a
                href={github.html_url || profile.github}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--coral)] hover:underline"
              >
                Explore full GitHub profile <ArrowUpRight size={14} />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
