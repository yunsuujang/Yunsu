# Yunsu Jang — Portfolio

A responsive personal portfolio built with Next.js App Router and TypeScript. It includes:

- A professional one-page homepage
- Three editable project case studies
- A printable resume page
- SEO metadata, sitemap, and robots configuration
- Responsive navigation and accessible interaction states
- Original SVG project illustrations, so the first version works without external image hosting

## 1. Run locally

Install Node.js 20.9 or newer, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## 2. Customize

Start with these files:

- `data/site.ts` — name, profile, education, experience, skills, links
- `data/projects.ts` — project titles, text, statistics, tools, and case-study content
- `public/*.svg` — project cover illustrations
- `app/globals.css` — colors, spacing, typography, and responsive design

See `CUSTOMIZE_ME.md` for a short editing checklist.

## 3. Deploy to Vercel

Upload all project files to your GitHub repository. In Vercel, import that repository and deploy using the automatically detected Next.js settings.

## 4. Replace the placeholder URL

Change `siteUrl` in `data/site.ts` after Vercel gives you the final production URL.
