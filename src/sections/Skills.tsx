import { useState } from "react";
import { ArrowRight, Code2, Globe2, Layers, Sparkles, Wrench } from "lucide-react";
import { Reveal, SectionHeader, SlidingTabs } from "../components/ui";
import TiltCard from "../components/TiltCard";
import { mern, skillGroups, type SkillGroup } from "../data";

const icons: Record<SkillGroup["id"], typeof Code2> = {
  web: Globe2,
  languages: Code2,
  core: Layers,
  tools: Wrench,
  professional: Sparkles,
};

const filters: { id: "all" | SkillGroup["id"]; label: string }[] = [
  { id: "all", label: "All Areas" },
  { id: "web", label: "Web & MERN" },
  { id: "languages", label: "Languages" },
  { id: "core", label: "CS Core" },
  { id: "tools", label: "Cloud & Git" },
  { id: "professional", label: "Delivery" },
];

export default function Skills() {
  const [active, setActive] = useState<"all" | SkillGroup["id"]>("all");
  const visibleGroups =
    active === "all" ? skillGroups : skillGroups.filter((g) => g.id === active);

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border)] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="02 · Technical Matrix"
            title="Tools & languages,"
            highlight="mapped honestly."
            accent="iris"
            subtitle="Filter by area — no inflated progress bars, just the stack and competencies I actively build with."
          />
        </Reveal>

        <div className="mt-8">
          <SlidingTabs
            tabs={filters}
            value={active}
            onChange={setActive}
            ariaLabel="Filter skill categories"
          />
        </div>

        <div
          key={active}
          className="animate-panel-enter mt-8 grid gap-4 md:grid-cols-6"
        >
          {visibleGroups.map((group) => {
            const Icon = icons[group.id];
            const isWeb = group.id === "web" && active === "all";
            return (
              <div
                key={group.id}
                className={
                  active !== "all"
                    ? "md:col-span-6"
                    : isWeb
                      ? "md:col-span-4"
                      : "md:col-span-2"
                }
              >
                <TiltCard className="surface-card surface-card-hover rounded-3xl p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-2xl"
                      style={{
                        backgroundColor: `var(--${group.tone}-soft)`,
                        color: `var(--${group.tone})`,
                      }}
                    >
                      <Icon size={18} />
                    </span>
                    <span
                      className="rounded-xl px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: `var(--${group.tone}-soft)`,
                        color: `var(--${group.tone})`,
                      }}
                    >
                      {group.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{group.blurb}</p>

                  {group.id === "web" && (
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {mern.map((m, i) => (
                        <div key={m.letter} className="flex items-center gap-2">
                          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-2.5 text-center min-w-[76px] transition-transform duration-300 hover:-translate-y-0.5">
                            <p
                              className="font-display text-xl font-bold"
                              style={{ color: `var(--${m.tone})` }}
                            >
                              {m.letter}
                            </p>
                            <p className="font-mono text-[10px] font-semibold text-[var(--text-primary)]">
                              {m.name}
                            </p>
                            <p className="font-mono text-[9px] text-[var(--text-muted)]">
                              {m.role}
                            </p>
                          </div>
                          {i < mern.length - 1 && (
                            <ArrowRight size={13} className="text-[var(--text-muted)] shrink-0" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2 pt-1">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
