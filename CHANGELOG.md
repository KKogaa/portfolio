# Changelog

All notable changes to this project will be documented in this file.

## [0.6.0] - 2026-12-20

### Added
- Microsoft Certified: Azure AI Fundamentals (AI-901), on the page and in the PDF CV
- AI skills group (Azure AI Foundry, MCP, Hugging Face, CLIP, Qdrant, Claude Code, GitHub Copilot)
- dotagents and specflow side projects, with architecture diagrams

### Changed
- Hero pitch now mentions AI
- Cloud & Infra and DevOps skills merged into one Cloud & DevOps group

## [0.5.0] - 2026-12-20

### Changed
- Redesigned layout: left-aligned hero with a CV download button and three quick facts, numbered sections, a two-column experience timeline, image cards for projects, a compact skills grid and a single contact card
- New design tokens: softer black, higher-contrast muted text, Inter as a variable font and monospace labels
- Shorter copy in English and Spanish; the page uses new short `highlights` per job, while the PDF CV keeps the full `bullets`
- wits now lists Qdrant instead of Elasticsearch, matching how its search service is wired

### Added
- Project images: a screenshot of comecuenta's live site and architecture diagrams for the other projects, drawn from each README (`scripts/project-diagrams.py`)
- Open Graph image (`public/og.png`) and large-image link previews
- Profile photo in the hero (WebP, 240 and 480 px)

## [0.4.0] - 2026-12-20

### Added
- Side projects section (comecuenta, extracto, inquilink, toktop, rio, wits) with code and live links
- Open Graph and Twitter tags for link previews, a canonical URL and schema.org Person data
- `robots.txt`
- Skip-to-content link, `main` landmark and labels on the nav, menu and language toggle

### Changed
- README now describes this project instead of the Vite template

## [0.3.0] - 2026-04-17

### Added
- English/Spanish language toggle
- Auto-detection of browser language
- Full i18n translations for all sections

## [0.2.0] - 2026-04-17

### Added
- Experience section with work history (Bitel, Tiendada, PUCP)
- Education section with degree info
- Certifications & Awards section
- Skills section with categorized technologies
- Contact section with Telegram and GitHub links

## [0.1.0] - 2026-04-17

### Added
- Initial project setup with React + TypeScript + Vite
- Tailwind CSS v4 integration
- Dark theme portfolio layout
- Home/Hero section
- Responsive navbar
- GitHub repository created
