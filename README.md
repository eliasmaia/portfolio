
# Elias Moraes — Portfolio

Personal portfolio showcasing my professional experience, technical projects, and software engineering skills, with a focus on backend development, APIs, and applied AI.

## Live Portfolio

- [English](https://eliasmoraes.vercel.app/en)
- [Português](https://eliasmoraes.vercel.app/pt)

## Features

- Bilingual content with locale-based routing
- Responsive and accessible user interface
- Professional experience and technical project case studies
- Type-safe content dictionaries
- SEO metadata and localized canonical URLs
- Sitemap, robots.txt, and locale-specific Open Graph images
- Downloadable public résumés

## Tech Stack

- Next.js — App Router
- React
- TypeScript
- Tailwind CSS
- Vercel — Hosting and Deployment
- Vercel Blob — Object Storage

## Project Structure

```text
app/
├── [locale]/
│   ├── layout.tsx
│   ├── page.tsx
│   └── opengraph-image.tsx
├── favicon.ico
├── globals.css
├── robots.ts
└── sitemap.ts

components/
data/
types/
public/
```

## Architectural Decisions

- Separation of content from presentation through localized dictionaries.
- TypeScript interfaces to establish explicit data contracts.
- Reusable components with well-defined responsibilities.
- Locale-based routing to support shareable URLs and multilingual SEO.
- Static generation of localized portfolio pages.
- Semantic HTML and accessible navigation.
- External storage of public résumé PDFs using Vercel Blob, keeping
  them out of the Git repository and allowing independent document
  management.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/eliasmaia/portfolio.git
cd portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Code Quality

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Deployment

The portfolio is hosted on Vercel, with automatic deployments triggered by updates to the production branch.

## Author

**Elias Moraes**

- [GitHub](https://github.com/eliasmaia)
- [LinkedIn](https://www.linkedin.com/in/elias-de-moraes-neto)
