# Lakshya Jadon — Developer Portfolio

A fast, accessible single-page developer portfolio built with **React 19 + TypeScript + Vite 7 + Tailwind CSS 4**.

The production build bundles the application into a self-contained **`dist/index.html`** for simple static hosting. Live GitHub/weather signals and web fonts use external services when network access is available.

## Highlights

- **Engineering Signal Lab theme**: Responsive visual system with a section-aware animated backdrop, reduced-motion support, and dark/light themes.
- **Recruiter-First Portfolio**: Clear executive summary, live availability status, 8.0 CGPA & delivery metrics, filterable skills matrix, and searchable credentials.
- **Built-in ATS Resume & PDF Export**: Interactive 1-page ATS resume preview (`ResumeModal`) with dedicated `@media print` styling so recruiters can save a clean PDF in one click.
- **Quick Command Palette (`Ctrl+K` / `⌘K`)**: Keyboard-first navigation, theme toggle, clipboard actions, and direct profile shortcuts.
- **Live Public APIs with Caching**:
  - **GitHub REST API** (`api.github.com`) for live profile & repository metrics with `sessionStorage` caching and resilient fallback.
  - **Open-Meteo API** (`api.open-meteo.com`) for live local weather telemetry in Aligarh alongside a live IST (`Asia/Kolkata`) clock.
- **Dark & Light Themes**: Pre-hydration theme detection with `localStorage` persistence.
- **Accessible by Design**: WCAG-conscious contrast in both themes, semantic HTML5 landmarks, keyboard navigation, `aria-live` notifications, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev      # start Vite dev server
npm run build    # generate OG preview, type-check, and build dist/
npm run preview  # preview production build locally
```

## Deployment

Push to the `main` branch to run the GitHub Actions workflow in `.github/workflows/deploy.yml`. The workflow builds the site and deploys `dist/` to GitHub Pages. In repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Content Configuration

All resume, experience, education, skills, and credential records are centralized in [`src/data.ts`](src/data.ts).
