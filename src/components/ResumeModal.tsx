import { useEffect, useRef } from "react";
import { Copy, Download, Printer, X } from "lucide-react";
import {
  awards,
  certificates,
  education,
  experience,
  profile,
  skillGroups,
} from "../data";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
}

export default function ResumeModal({ open, onClose, onCopy }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [open]);

  if (!open) return null;

  const atsSummary =
    `Software Developer and BCA undergraduate (${education.cgpa} CGPA). My freelance client work from 2021–2026 included Excel sheets, PowerPoint presentations, graphic design, basic web pages, and related online services. I also build MERN applications and practice Java and Data Structures & Algorithms.`;

  const careerHighlights = [
    "Freelance client work from 2021–2026 across spreadsheets, presentations, graphic design, and basic web pages.",
    `${education.cgpa}/10 CGPA in BCA Computer Science at Lovely Professional University.`,
    "Open Source Connect Global 2026 contributor and OSCC-2026 challenge participant.",
    "Google Cloud Arcade labs and completed Alpha DSA with Java curriculum.",
  ];
  const resumeCertificates = certificates.slice(0, 4);
  const certificateDescription = (certificate: (typeof certificates)[number]) =>
    `${certificate.org} (${[
      certificate.type,
      ...(certificate.date ? [certificate.date] : []),
      ...(certificate.certId ? [`ID: ${certificate.certId}`] : []),
    ].join(", ")})`;

  const plainAtsText = [
    `${profile.name.toUpperCase()}`,
    `Software Developer | Full-Stack Web (MERN) | Java & Data Structures | Cloud Fundamentals`,
    `${profile.location} (Remote & Contract Available) | ${profile.email} | github.com/${profile.githubHandle} | linkedin.com/in/${profile.linkedinHandle}`,
    "",
    "PROFESSIONAL SUMMARY",
    atsSummary,
    "",
    "CAREER HIGHLIGHTS",
    ...careerHighlights.map((highlight) => `* ${highlight}`),
    "",
    "CORE TECHNICAL SKILLS",
    ...skillGroups.map((g) => `- ${g.title}: ${g.items.join(", ")}`),
    "",
    "EXPERIENCE & CONTRACT DELIVERY",
    ...experience.flatMap((j) => [
      `${j.role} | ${j.org} — ${j.place} (${j.period})`,
      ...j.points.map((p) => `* ${p}`),
      "",
    ]),
    "EDUCATION",
    `${education.degree} — ${education.school} (${education.period}) | CGPA: ${education.cgpa}/10`,
    `Relevant Coursework: ${education.coursework.join(", ")}`,
    "",
    "PROGRAMS, OPEN SOURCE & CERTIFICATIONS",
    ...awards.map((a) => `* ${a.name} (${a.date}) — ${a.note}`),
    ...resumeCertificates.map(
      (certificate) => `* ${certificate.title} — ${certificateDescription(certificate)}`
    ),
  ].join("\n");

  const downloadTxt = () => {
    const blob = new Blob([plainAtsText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Lakshya_Jadon_ATS_Resume.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6 backdrop-blur-sm print-only-sheet"
      role="dialog"
      aria-modal="true"
      aria-label="ATS-Friendly Resume"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="animate-panel-enter flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-white text-zinc-900 shadow-2xl print-only-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar (hidden in print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-[#fbf8f3] px-5 py-3.5">
          <div>
            <p className="font-display text-sm font-bold text-zinc-900">
              ATS-Optimized Contract &amp; Engineering Resume
            </p>
            <p className="text-xs text-zinc-600">
              Single-column parser-safe format · Print to PDF or download plain ATS text
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => onCopy(plainAtsText, "ATS resume text copied")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
            >
              <Copy size={13} /> Copy ATS Text
            </button>
            <button
              type="button"
              onClick={downloadTxt}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
            >
              <Download size={13} /> .TXT
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#d96b4d] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95"
            >
              <Printer size={13} /> Save as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="rounded-xl p-1.5 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Single-Column Machine-Parseable ATS Sheet */}
        <div className="overflow-y-auto p-7 sm:p-10 text-[12.5px] leading-[1.48] text-zinc-800 print-only-sheet">
          <header className="border-b-2 border-zinc-900 pb-3">
            <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
              {profile.name}
            </h1>
            <p className="mt-0.5 text-sm font-semibold text-zinc-800">
              Software Developer — Full-Stack Web (MERN) · Java &amp; Data Structures · Cloud Fundamentals
            </p>
            <p className="mt-1.5 flex flex-wrap gap-x-2.5 gap-y-0.5 text-xs text-zinc-700">
              <span>{profile.location} (Remote / Contract Ready)</span>
              <span>|</span>
              <span>{profile.email}</span>
              <span>|</span>
              <span>github.com/{profile.githubHandle}</span>
              <span>|</span>
              <span>linkedin.com/in/{profile.linkedinHandle}</span>
            </p>
          </header>

          <section className="mt-4">
            <h2 className="border-b border-zinc-300 pb-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-900">
              Professional Summary
            </h2>
            <p className="mt-1.5 text-zinc-700">{atsSummary}</p>
          </section>

          <section className="mt-4">
            <h2 className="border-b border-zinc-300 pb-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-900">
              Career Highlights
            </h2>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-zinc-700">
              {careerHighlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>

          <section className="mt-4">
            <h2 className="border-b border-zinc-300 pb-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-900">
              Core Technical Skills
            </h2>
            <div className="mt-1.5 space-y-1">
              {skillGroups.map((g) => (
                <p key={g.id}>
                  <strong className="text-zinc-900">{g.title}:</strong>{" "}
                  <span className="text-zinc-700">{g.items.join(", ")}</span>
                </p>
              ))}
            </div>
          </section>

          <section className="mt-4">
            <h2 className="border-b border-zinc-300 pb-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-900">
              Experience &amp; Contract Delivery
            </h2>
            <div className="mt-2 space-y-3">
              {experience.map((job) => (
                <div key={job.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-zinc-950">
                      {job.role} — <span className="font-semibold text-zinc-800">{job.org}</span>{" "}
                      <span className="font-normal text-zinc-600">({job.place})</span>
                    </p>
                    <span className="font-mono text-[11px] text-zinc-600">{job.period}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-700">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-4">
            <h2 className="border-b border-zinc-300 pb-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-900">
              Education
            </h2>
            <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-bold text-zinc-950">{education.school}</p>
                <p className="text-zinc-700">{education.degree}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-zinc-950">CGPA: {education.cgpa} / 10.0</p>
                <p className="font-mono text-[11px] text-zinc-600">{education.period}</p>
              </div>
            </div>
            <p className="mt-1 text-zinc-700">
              <strong>Relevant Coursework:</strong> {education.coursework.join(", ")}
            </p>
          </section>

          <section className="mt-4">
            <h2 className="border-b border-zinc-300 pb-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-900">
              Programs, Open Source &amp; Certifications
            </h2>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-zinc-700">
              {awards.map((a) => (
                <li key={a.name}>
                  <strong className="text-zinc-900">{a.name}</strong> ({a.date}) — {a.note}
                </li>
              ))}
              {resumeCertificates.map((certificate) => (
                <li key={certificate.title}>
                  <strong className="text-zinc-900">{certificate.title}</strong> —{" "}
                  {certificateDescription(certificate)}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
