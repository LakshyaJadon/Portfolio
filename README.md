# Lakshya Jadon | Developer Portfolio

I'm a BCA student building web apps. This portfolio is where you can see my skills, experience, credentials, résumé, and contact links.

## Live site

[lakshyajadon.github.io/Portfolio/](https://lakshyajadon.github.io/Portfolio/)

## What's inside

- A résumé you can print to PDF or download as text
- A keyboard quick menu for navigation and common actions (`Ctrl+K` / `Cmd+K`)
- Filterable skill groups and searchable credentials
- Direct email, GitHub, and LinkedIn links

## Built with

- React
- TypeScript
- Vite
- Tailwind CSS

## Run locally

The repository includes an npm lockfile. From the repository root:

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The GitHub Actions workflow uses Node.js 20.

## Deployment

The workflow in `.github/workflows/deploy.yml` runs on pushes to `main` and on manual `workflow_dispatch`. It installs dependencies, builds the site, and deploys `dist/` to GitHub Pages. Vite uses a relative asset base so the site works at the `/Portfolio/` path.

## Contact

- Email: [lakshyajadon1104@gmail.com](mailto:lakshyajadon1104@gmail.com)
- [GitHub](https://github.com/LakshyaJadon)
- [LinkedIn](https://www.linkedin.com/in/lakshya-jadon-517597279)
