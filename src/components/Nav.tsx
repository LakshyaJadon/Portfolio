import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Code2,
  Command,
  FileText,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  User,
  X,
} from "lucide-react";
import { cn } from "../utils/cn";

interface NavProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

const links = [
  { id: "about", href: "#about", label: "Overview" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "journey", href: "#journey", label: "Experience" },
  { id: "honors", href: "#honors", label: "Credentials" },
  { id: "contact", href: "#contact", label: "Contact" },
];

const bottomLinks = [
  { id: "about", href: "#about", label: "Overview", icon: User },
  { id: "skills", href: "#skills", label: "Skills", icon: Code2 },
  { id: "journey", href: "#journey", label: "Work", icon: Briefcase },
  { id: "honors", href: "#honors", label: "Certs", icon: Trophy },
  { id: "contact", href: "#contact", label: "Contact", icon: Mail },
];

export default function Nav({
  theme,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
}: NavProps) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("top");
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...links.map((link) => link.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.4] }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className="no-print fixed inset-x-0 top-0 z-40">
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-[var(--sage)] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div
          className={cn(
            "transition-all duration-300",
            scrolled ? "border-b border-[var(--border)] shadow-lg backdrop-blur-2xl" : "bg-transparent"
          )}
          style={scrolled ? { backgroundColor: "var(--nav-bg)" } : undefined}
        >
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-8"
          >
            <a href="#top" className="group flex min-w-0 items-center gap-3" aria-label="Back to top">
              <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-display text-sm font-bold text-[var(--iris)] shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <span className="absolute inset-0 bg-gradient-to-br from-[var(--iris-soft)] to-transparent" />
                <span className="relative">LJ</span>
              </span>
              <span className="hidden min-w-0 sm:block">
                <span className="block truncate font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                  Lakshya Jadon
                </span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                  Software Developer
                </span>
              </span>
            </a>

            <ul className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5 shadow-sm backdrop-blur-xl lg:flex">
              {links.map((link) => {
                const active = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative block rounded-full px-3.5 py-2 text-[11px] font-semibold transition-all duration-300",
                        active
                          ? "bg-[var(--iris-soft)] text-[var(--iris)] shadow-sm"
                          : "text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {link.label}
                      {active && (
                        <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[var(--iris)] to-transparent" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open quick command menu"
                className="hidden items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-[11px] text-[var(--text-muted)] backdrop-blur-xl transition-colors hover:border-[var(--iris)] hover:text-[var(--text-primary)] md:inline-flex"
              >
                <Command size={13} className="text-[var(--iris)]" />
                <span>Quick menu</span>
                <kbd className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[9px]">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] backdrop-blur-xl transition-all duration-300 hover:rotate-6 hover:border-[var(--amber)] hover:text-[var(--amber)]"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="primary-button hidden items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[11px] font-bold transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
              >
                <FileText size={14} />
                <span>Résumé</span>
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={open}
                aria-controls="mobile-drawer"
                className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] backdrop-blur-xl lg:hidden"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>

        <div
          id="mobile-drawer"
          aria-hidden={!open}
          inert={!open}
          className={cn(
            "overflow-hidden border-b border-[var(--border)] backdrop-blur-2xl transition-all duration-300 lg:hidden",
            open ? "max-h-[30rem] opacity-100" : "max-h-0 border-b-0 opacity-0"
          )}
          style={{ backgroundColor: "var(--nav-bg)" }}
        >
          <ul className="space-y-1 px-5 py-4">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => {
                    setOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    activeId === link.id
                      ? "bg-[var(--iris-soft)] text-[var(--iris)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {link.label}
                  {activeId === link.id && <Sparkles size={14} />}
                </a>
              </li>
            ))}
            <li className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  menuButtonRef.current?.focus();
                  onOpenCommand();
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-3 text-xs font-semibold text-[var(--sage)]"
              >
                <Command size={14} /> Quick Actions
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  menuButtonRef.current?.focus();
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-[var(--sage)] px-3 py-3 text-xs font-semibold text-[var(--primary-button-text)]"
              >
                <FileText size={14} /> Résumé
              </button>
            </li>
          </ul>
        </div>
      </header>

      <nav
        aria-label="Mobile quick navigation"
        className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_35px_rgba(0,0,0,0.12)] backdrop-blur-2xl lg:hidden"
        style={{ backgroundColor: "var(--nav-bg)" }}
      >
        <div className="grid grid-cols-5">
          {bottomLinks.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "relative flex flex-col items-center gap-1 py-2.5 transition-colors",
                  active ? "text-[var(--iris)]" : "text-[var(--text-muted)]"
                )}
              >
                {active && (
                  <span className="absolute inset-x-5 top-0 h-0.5 rounded-full bg-[var(--iris)] shadow-[0_0_10px_var(--iris)]" />
                )}
                <link.icon size={17} />
                <span className="font-mono text-[9px]">{link.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}