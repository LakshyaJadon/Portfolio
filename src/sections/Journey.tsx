import {
  Brain,
  Briefcase,
  CalendarDays,
  Cloud,
  Code2,
  GraduationCap,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { Reveal, SectionHeader } from "../components/ui";
import TiltCard from "../components/TiltCard";
import { education, experience, tracks } from "../data";

const trackMeta = [
  { Icon: Code2, tone: "coral" },
  { Icon: Brain, tone: "iris" },
  { Icon: Cloud, tone: "sage" },
] as const;

export default function Journey() {
  const cgpa = Number(education.cgpa);
  const RING = 2 * Math.PI * 32;
  const pct = Math.max(0, Math.min(cgpa / 10, 1));

  return (
    <section
      id="journey"
      className="relative border-t border-[var(--border)] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="03 · Experience & Education"
            title="Track record &"
            highlight="academic rigor."
            accent="amber"
            subtitle="Four years of independent client work paired with structured computer science coursework."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Experience Timeline */}
          <div className="space-y-5">
            {experience.map((job, i) => (
              <Reveal key={job.role} delay={i * 90}>
                <TiltCard className="surface-card surface-card-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--amber-soft)] text-[var(--amber)]">
                        <Briefcase size={18} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                          {job.role}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)]">
                          {job.org} · {job.place}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-block rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                        {job.period}
                      </span>
                      <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                        {job.type}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--coral)]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {job.outcome && (
                    <div className="mt-5 flex gap-3 rounded-2xl border border-[var(--border)] bg-[var(--sage-soft)]/55 px-4 py-3.5">
                      <TrendingUp size={16} className="mt-0.5 shrink-0 text-[var(--sage)]" />
                      <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
                        {job.outcome}
                      </p>
                    </div>
                  )}
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* Right Rail: Education + Focus Tracks */}
          <div className="space-y-5">
            <Reveal delay={110}>
              <TiltCard className="surface-card rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--iris-soft)] text-[var(--iris)]">
                    <GraduationCap size={19} />
                  </span>
                  <span className="rounded-xl bg-[var(--iris-soft)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--iris)]">
                    Education
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  {education.school}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{education.degree}</p>

                <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={13} className="text-[var(--coral)]" /> {education.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} className="text-[var(--sage)]" /> {education.place}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Current CGPA
                    </p>
                    <p className="font-display text-3xl font-bold text-[var(--sage)]">
                      {education.cgpa}
                      <span className="text-base font-normal text-[var(--text-muted)]"> / 10</span>
                    </p>
                  </div>
                  <div className="relative h-18 w-18">
                    <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        fill="none"
                        stroke="var(--border-strong)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        fill="none"
                        stroke="var(--sage)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={`${pct * RING} ${RING}`}
                      />
                    </svg>
                    <span className="absolute inset-0 grid place-items-center font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                      {Math.round(pct * 100)}%
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {education.coursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>

            <Reveal delay={170}>
              <div className="surface-card rounded-3xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Active Engineering Focus
                </p>
                <div className="mt-4 space-y-3">
                  {tracks.map((t, idx) => {
                    const { Icon, tone } = trackMeta[idx];
                    return (
                      <div
                        key={t.title}
                        className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-4 transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-[var(--text-primary)]">
                            <Icon size={15} style={{ color: `var(--${tone})` }} />
                            {t.title}
                          </span>
                          <span
                            className="font-mono text-[10px] font-semibold"
                            style={{ color: `var(--${tone})` }}
                          >
                            {t.tag}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                          {t.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
