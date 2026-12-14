import { ArrowUp, FileText, Mail, Share2 } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  Reveal,
  SectionHeader,
} from "../components/ui";
import { profile } from "../data";

interface ContactProps {
  onOpenResume: () => void;
  onShare: () => void;
}

export default function Contact({ onOpenResume, onShare }: ContactProps) {
  return (
    <section id="contact" className="relative border-t border-[var(--border)] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Get in touch"
            accent="sage"
            subtitle="Reach me directly by email or LinkedIn."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <a
              href={`mailto:${profile.email}`}
              className="surface-card surface-card-hover block h-full rounded-3xl p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage)]">
                <Mail size={18} />
              </span>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Email
              </p>
              <p className="mt-1 break-all text-sm font-semibold text-[var(--text-primary)]">
                {profile.email}
              </p>
            </a>
          </Reveal>

          <Reveal delay={70}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="surface-card surface-card-hover block h-full rounded-3xl p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage)]">
                <LinkedinIcon size={18} />
              </span>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                LinkedIn
              </p>
              <p className="mt-1 break-all text-sm font-semibold text-[var(--text-primary)]">
                /in/{profile.linkedinHandle}
              </p>
            </a>
          </Reveal>

          <Reveal delay={140}>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="surface-card surface-card-hover block h-full rounded-3xl p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage)]">
                <GithubIcon size={18} />
              </span>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                GitHub
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                @{profile.githubHandle}
              </p>
            </a>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="surface-card mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
            <p className="text-sm text-[var(--text-secondary)]">
              My résumé is available to view, print, or download as text.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--sage)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-button-text)] transition-opacity hover:opacity-90"
              >
                <FileText size={15} /> View résumé
              </button>
              <button
                type="button"
                onClick={onShare}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <Share2 size={15} /> Share
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
          <p className="font-mono text-xs text-[var(--text-muted)]">
            © 2026 {profile.name} · {profile.location}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
              <ArrowUp size={13} />
            </span>
          </a>
        </div>
      </footer>
    </section>
  );
}
