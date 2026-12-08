import { useCallback, useEffect, useState } from "react";
import CommandPalette from "./components/CommandPalette";
import CursorEffect from "./components/CursorEffect";
import Nav from "./components/Nav";
import ResumeModal from "./components/ResumeModal";
import { Toast } from "./components/ui";
import { profile } from "./data";
import { useLiveSignals } from "./hooks/useLiveSignals";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Honors from "./sections/Honors";
import Journey from "./sections/Journey";
import Skills from "./sections/Skills";

function getInitialTheme(): "dark" | "light" {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(getInitialTheme);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [activeSignal, setActiveSignal] = useState("about");
  const { github, repos, ghStatus, weather, istTime, isActiveHours } = useLiveSignals();

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("lj-theme", next);
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  }, []);

  const copyText = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        notify(label);
      } catch {
        notify("Copy unavailable — please copy manually");
      }
    },
    [notify]
  );

  const sharePortfolio = useCallback(async () => {
    const shareData = {
      title: `${profile.name} — ${profile.title}`,
      text: `${profile.name} | ${profile.headline}`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // user cancelled or unsupported in context; fall back to clipboard
      }
    }
    copyText(window.location.href, "Portfolio link copied to clipboard");
  }, [copyText]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const ids = ["about", "skills", "journey", "honors", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSignal(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.12, 0.25, 0.45] }
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="noise relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-body antialiased">
      <CursorEffect />
      <div className={`signal-field signal-${activeSignal} no-print`} aria-hidden="true">
        <span className="signal-grid" />
        <span className="signal-orb signal-orb-one" />
        <span className="signal-orb signal-orb-two" />
        <span className="signal-beam signal-beam-one" />
        <span className="signal-beam signal-beam-two" />
      </div>
      <a href="#main-content" className="skip-link no-print">
        Skip to main content
      </a>

      <Nav
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content" className="no-print">
        <Hero
          theme={theme}
          istTime={istTime}
          isActiveHours={isActiveHours}
          weather={weather}
          onOpenResume={() => setResumeOpen(true)}
          onCopy={copyText}
          onShare={sharePortfolio}
        />
        <About github={github} repos={repos} ghStatus={ghStatus} />
        <Skills />
        <Journey />
        <Honors />
        <Contact
          onCopy={copyText}
          onOpenResume={() => setResumeOpen(true)}
          onShare={sharePortfolio}
        />
      </main>

      <div className="no-print h-16 lg:hidden" aria-hidden="true" />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onCopy={copyText}
        onShare={sharePortfolio}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onCopy={copyText}
      />

      <Toast message={toast} />
    </div>
  );
}
