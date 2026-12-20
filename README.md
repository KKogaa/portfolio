# Andrés Koga — Portfolio

Personal portfolio and résumé of Andrés Kenichi Koga Nakay, backend software engineer in Lima, Peru.

**Live:** https://portfolio-tau-orpin-44l7uhcupk.vercel.app

## What's on the site

- Work experience at BCP (CIX Centro de Innovacxión), NTT DATA, Bitel, Tiendada and PUCP
- Side projects, linked to their GitHub repositories and live sites
- Skills, education, languages and certifications
- English and Spanish, picked from the browser language with a toggle in the nav
- A one-page Harvard-format CV, generated as a PDF in the browser in either language

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, jsPDF for the CV, and Vercel Analytics. Deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and build to dist/
npm run lint
```

## Editing content

All text lives in [`src/data.ts`](src/data.ts), in both languages:

- `translations` holds the section copy and each job.
- `projects`, `skills` and `certificates` are plain arrays.
- `profile`, `headline` and `summary` feed both the page and the PDF CV.

The PDF layout is in [`src/cv-pdf.ts`](src/cv-pdf.ts). It tightens line spacing until the CV fits on one page.
