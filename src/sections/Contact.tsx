import { useState, type FormEvent } from "react";
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Send,
  Share2,
} from "lucide-react";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  Reveal,
  SectionHeader,
} from "../components/ui";
import { profile } from "../data";

interface ContactProps {
  onCopy: (text: string, label: string) => void;
  onOpenResume: () => void;
  onShare: () => void;
}

const inquiryTypes = [
  "Contract Web Development",
  "Software Engineering Internship",
  "Entry-Level Developer Role",
  "Open-Source Collaboration",
];

export default function Contact({ onCopy, onOpenResume, onShare }: ContactProps) {
  const [roleType, setRoleType] = useState(inquiryTypes[0]);
  const [senderName, setSenderName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const buildBrief = () => {
    const from = senderName.trim() || "Hiring Team";
    const org = company.trim() ? ` (${company.trim()})` : "";
    const bodyText =
      message.trim() ||
      `Hi Lakshya, we reviewed your portfolio and would like to discuss a ${roleType} opportunity with you.`;
    return `Hi Lakshya,\n\nInquiry Type: ${roleType}\nFrom: ${from}${org}\n\n${bodyText}\n\nBest regards,\n${from}${org}`;
  };

  const subjectText = `${roleType}${company.trim() ? ` — ${company.trim()}` : ""}`;
  const briefText = buildBrief();
  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(
    briefText.replace(/\n/g, "\r\n")
  )}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(briefText)}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    profile.email
  )}&subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(briefText)}`;

  const handleOpenMail = (e: FormEvent) => {
    e.preventDefault();
    window.open(gmailHref, "_blank", "noopener,noreferrer");
  };

  const handleCopyEmail = () => {
    onCopy(profile.email, "Email copied to clipboard");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border)] scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeader
            eyebrow="05 · Get in Touch"
            title="Let's build something"
            highlight="together."
            accent="coral"
            subtitle="Open to contract builds, internships, and entry-level engineering roles — remote or relocation across India."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Opportunity Brief Composer */}
          <Reveal delay={70}>
            <form
              onSubmit={handleOpenMail}
              className="surface-card rounded-3xl p-6 sm:p-8"
              aria-label="Opportunity inquiry composer"
            >
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Quick Opportunity Brief
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                Compose a clean note to launch in your email app or copy directly for LinkedIn messages.
              </p>

              <div className="mt-5">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Opportunity Type
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {inquiryTypes.map((type) => {
                    const active = roleType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setRoleType(type)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                          active
                            ? "bg-[var(--coral)] text-white shadow-sm"
                            : "border border-[var(--border)] bg-[var(--bg-subtle)]/75 text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="recruiter-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="recruiter-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="mt-1.5 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--coral)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="recruiter-company"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Company / Team
                  </label>
                  <input
                    id="recruiter-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Studio / Engineering Team"
                    className="mt-1.5 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--coral)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="recruiter-msg"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Scope or Message
                </label>
                <textarea
                  id="recruiter-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share project scope, contract timeline, or role details..."
                  className="mt-1.5 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--coral)] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--coral)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Send size={15} /> Send via Gmail <ExternalLink size={13} />
                </a>
                <a
                  href={mailtoHref}
                  onClick={() =>
                    onCopy(briefText, "Launching email app (brief also copied as backup)")
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <Mail size={14} className="text-[var(--iris)]" /> Default Mail App
                </a>
                <a
                  href={outlookHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-3.5 py-3 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  Outlook <ExternalLink size={12} />
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(briefText, "Formatted brief copied to clipboard")}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Copy size={14} className="text-[var(--sage)]" /> Copy Brief
                </button>
              </div>
            </form>
          </Reveal>

          {/* Direct Email & Social Cards (No Phone Number) */}
          <div className="grid gap-4 sm:grid-cols-2 content-start">
            <Reveal delay={100} className="sm:col-span-2">
              <div className="surface-card rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block truncate font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--coral)]"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} className="text-[var(--sage)]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} className="text-[var(--coral)]" /> Copy
                    </>
                  )}
                </button>
              </div>
            </Reveal>

            <Reveal delay={130}>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="surface-card surface-card-hover block rounded-3xl p-5 h-full"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--iris-soft)] text-[var(--iris)]">
                  <LinkedinIcon size={17} />
                </span>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  LinkedIn
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)]">
                  /in/{profile.linkedinHandle}
                </p>
              </a>
            </Reveal>

            <Reveal delay={160}>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="surface-card surface-card-hover block rounded-3xl p-5 h-full"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage)]">
                  <GithubIcon size={17} />
                </span>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  GitHub
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  @{profile.githubHandle}
                </p>
              </a>
            </Reveal>

            <Reveal delay={190}>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                className="surface-card surface-card-hover block rounded-3xl p-5 h-full"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--coral-soft)] text-[var(--coral)]">
                  <InstagramIcon size={17} />
                </span>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Instagram
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  @{profile.instagramHandle}
                </p>
              </a>
            </Reveal>

            <Reveal delay={220}>
              <div className="surface-card rounded-3xl p-5 h-full flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--amber-soft)] text-[var(--amber)]">
                    <MapPin size={17} />
                  </span>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {profile.location}
                  </p>
                </div>
                <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">
                  Remote &amp; Relocation Open
                </p>
              </div>
            </Reveal>

            <Reveal delay={250} className="sm:col-span-2">
              <div className="surface-card rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Need a parser-safe summary for your ATS or contract shortlist?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--sage-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--sage)] hover:opacity-90"
                  >
                    <FileText size={14} /> ATS Resume
                  </button>
                  <button
                    type="button"
                    onClick={onShare}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--iris-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--iris)] hover:opacity-90"
                  >
                    <Share2 size={14} /> Share
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-display text-xs font-bold text-[var(--coral)]">
              LJ
            </span>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              © 2026 {profile.name} · {profile.location}
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-[var(--text-muted)]">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--coral)]"
            >
              <Mail size={13} /> {profile.email}
            </a>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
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
