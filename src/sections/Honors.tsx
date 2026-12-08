import { useMemo, useState } from "react";
import {
  Brain,
  CalendarDays,
  Car,
  Cloud,
  Cpu,
  ExternalLink,
  GitBranch,
  GitPullRequestArrow,
  Globe2,
  GraduationCap,
  Hash,
  HeartPulse,
  Medal,
  Presentation,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Reveal, SectionHeader, SlidingTabs } from "../components/ui";
import TiltCard from "../components/TiltCard";
import { awards, certificates, type Certificate } from "../data";

const awardMeta = [
  { Icon: GitPullRequestArrow, tone: "sage" },
  { Icon: Globe2, tone: "iris" },
  { Icon: Cloud, tone: "coral" },
  { Icon: Medal, tone: "amber" },
] as const;

const kindIcons: Record<Certificate["kind"], typeof Brain> = {
  quiz: Brain,
  ai: Cpu,
  med: HeartPulse,
  road: Car,
  oss: GitBranch,
  workshop: Presentation,
  course: GraduationCap,
};

const typeStyle: Record<Certificate["type"], { color: string; bg: string }> = {
  Contributor: { color: "var(--sage)", bg: "var(--sage-soft)" },
  Completion: { color: "var(--coral)", bg: "var(--coral-soft)" },
  Participation: { color: "var(--iris)", bg: "var(--iris-soft)" },
};

const filterTabs: { id: "All" | Certificate["type"]; label: string }[] = [
  { id: "All", label: "All" },
  { id: "Contributor", label: "Contributor" },
  { id: "Completion", label: "Completion" },
  { id: "Participation", label: "Participation" },
];

export default function Honors() {
  const [typeFilter, setTypeFilter] = useState<"All" | Certificate["type"]>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return certificates.filter((c) => {
      const matchesType = typeFilter === "All" || c.type === typeFilter;
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.org.toLowerCase().includes(q) ||
        (c.note?.toLowerCase().includes(q) ?? false);
      return matchesType && matchesQuery;
    });
  }, [typeFilter, search]);

  return (
    <section
      id="honors"
      className="relative border-t border-[var(--border)] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="04 · Verified Proof"
            title="Milestones &"
            highlight="credentials."
            accent="sage"
            subtitle="Open-source cohorts, Google Cloud skill labs, coursework completions, and hackathons — filterable for quick verification."
          />
        </Reveal>

        {/* Headline Programs */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {awards.map((a, i) => {
            const { Icon, tone } = awardMeta[i % awardMeta.length];
            return (
              <Reveal key={a.name} delay={i * 70}>
                <TiltCard className="surface-card surface-card-hover rounded-3xl p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-2xl"
                      style={{
                        backgroundColor: `var(--${tone}-soft)`,
                        color: `var(--${tone})`,
                      }}
                    >
                      <Icon size={18} />
                    </span>
                    <span
                      className="rounded-xl px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: `var(--${tone}-soft)`,
                        color: `var(--${tone})`,
                      }}
                    >
                      {a.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                    {a.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                    {a.note}
                  </p>
                  <p
                    className="mt-4 border-t border-[var(--border)] pt-3 font-mono text-xs font-medium"
                    style={{ color: `var(--${tone})` }}
                  >
                    {a.date}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Sliding Filter Tabs & Search */}
        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SlidingTabs
            tabs={filterTabs}
            value={typeFilter}
            onChange={setTypeFilter}
            ariaLabel="Filter certificates by category"
          />

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                size={14}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search certificates..."
                aria-label="Search certificates"
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] py-2.5 pl-9 pr-3.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--coral)] focus:outline-none"
              />
            </div>
            <span
              aria-live="polite"
              className="font-mono text-xs text-[var(--text-muted)] shrink-0"
            >
              {filtered.length}/{certificates.length}
            </span>
          </div>
        </div>

        {/* Certificate Grid */}
        {filtered.length === 0 ? (
          <div className="surface-card animate-panel-enter mt-6 rounded-3xl p-8 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No certificates match &ldquo;{search}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setTypeFilter("All");
                setSearch("");
              }}
              className="mt-3 font-mono text-xs font-semibold text-[var(--coral)] hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            key={`${typeFilter}-${search}`}
            className="animate-panel-enter mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {filtered.map((cert) => {
              const Icon = kindIcons[cert.kind];
              const badge = typeStyle[cert.type];
              return (
                <TiltCard
                  key={cert.title}
                  className="surface-card surface-card-hover rounded-3xl p-5 h-full flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                      style={{ backgroundColor: badge.bg, color: badge.color }}
                    >
                      <Icon size={17} />
                    </span>
                    <span
                      className="rounded-xl px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                      style={{ backgroundColor: badge.bg, color: badge.color }}
                    >
                      {cert.type}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {cert.org}
                  </p>

                  {cert.note && (
                    <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {cert.note}
                    </p>
                  )}
                  {!cert.note && <span className="flex-1" />}

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {cert.date && (
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays size={11} className="text-[var(--sage)]" /> {cert.date}
                      </span>
                    )}
                    {cert.team && (
                      <span className="inline-flex items-center gap-1">
                        <Users size={11} className="text-[var(--coral)]" /> {cert.team}
                      </span>
                    )}
                    {cert.certId && (
                      <span className="inline-flex items-center gap-1" title={cert.certId}>
                        <Hash size={11} className="text-[var(--iris)]" />
                        {cert.certId.slice(0, 10)}…
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    {cert.via ? (
                      <a
                        href={cert.via.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--sage)] hover:underline"
                      >
                        <ShieldCheck size={12} />
                        Issued via {cert.via.label}
                        <ExternalLink size={11} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                        <ShieldCheck size={12} className="text-[var(--sage)]" />
                        Original QR on file
                      </span>
                    )}
                  </div>
                </TiltCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
