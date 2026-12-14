import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Copy,
  FileText,
  Moon,
  Search,
  Share2,
  Sun,
  X,
} from "lucide-react";
import { profile } from "../data";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onCopy: (text: string, label: string) => void;
  onShare: () => void;
}

type ActionItem = {
  id: string;
  label: string;
  hint: string;
  group: "Actions" | "Navigate" | "Profiles";
  run: () => void;
};

export default function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onOpenResume,
  onCopy,
  onShare,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const paletteRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const actions = useMemo<ActionItem[]>(
    () => [
      {
        id: "resume",
        label: "Open résumé",
        hint: "Print or download",
        group: "Actions",
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${profile.email})`,
        hint: "Clipboard",
        group: "Actions",
        run: () => {
          onCopy(profile.email, "Email copied to clipboard");
          onClose();
        },
      },
      {
        id: "share",
        label: "Share Portfolio with Hiring Team",
        hint: "Copy / Share URL",
        group: "Actions",
        run: () => {
          onShare();
          onClose();
        },
      },
      {
        id: "theme",
        label: `Switch to ${theme === "dark" ? "Warm Light" : "Twilight Dark"} Theme`,
        hint: "Appearance",
        group: "Actions",
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "nav-about",
        label: "Go to Overview & Live GitHub",
        hint: "#about",
        group: "Navigate",
        run: () => {
          onClose();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-skills",
        label: "Go to Skills & Tech Stack",
        hint: "#skills",
        group: "Navigate",
        run: () => {
          onClose();
          document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-journey",
        label: "Go to Experience & Education",
        hint: "#journey",
        group: "Navigate",
        run: () => {
          onClose();
          document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-honors",
        label: "Go to Credentials & Certificates",
        hint: "#honors",
        group: "Navigate",
        run: () => {
          onClose();
          document.getElementById("honors")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        hint: "#contact",
        group: "Navigate",
        run: () => {
          onClose();
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "ext-linkedin",
        label: "Open LinkedIn Profile",
        hint: "External",
        group: "Profiles",
        run: () => {
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-github",
        label: "Open GitHub Profile",
        hint: `@${profile.githubHandle}`,
        group: "Profiles",
        run: () => {
          window.open(profile.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [onClose, onCopy, onOpenResume, onShare, onToggleTheme, theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setQuery("");
      setActiveIndex(0);
      inputRef.current?.focus();
      return () => {
        previousFocusRef.current?.focus();
        previousFocusRef.current = null;
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      } else if (e.key === "Tab") {
        const focusable = paletteRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <div
        ref={paletteRef}
        className="animate-panel-enter w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search size={17} className="text-[var(--text-muted)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, resume, or actions..."
            aria-label="Search portfolio commands"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--text-muted)]">
              No matching actions found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? "bg-[var(--coral-soft)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    {item.id === "resume" ? (
                      <FileText size={15} className="text-[var(--coral)]" />
                    ) : item.id.startsWith("copy") ? (
                      <Copy size={15} className="text-[var(--sage)]" />
                    ) : item.id === "share" ? (
                      <Share2 size={15} className="text-[var(--iris)]" />
                    ) : item.id === "theme" ? (
                      theme === "dark" ? (
                        <Sun size={15} className="text-[var(--amber)]" />
                      ) : (
                        <Moon size={15} className="text-[var(--iris)]" />
                      )
                    ) : (
                      <ArrowRight size={15} className="text-[var(--sage)]" />
                    )}
                    {item.label}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
          <span>↑↓ navigate · ↵ select</span>
          <span>ESC close</span>
        </div>
      </div>
    </div>
  );
}
