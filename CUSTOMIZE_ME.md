# First edits to make

This version is intentionally complete enough to publish immediately, while keeping all personal content easy to edit.

## Essential edits

### `data/site.ts`

1. Confirm the email address.
2. Add your LinkedIn URL.
3. Replace the temporary `siteUrl` after the first Vercel deployment.
4. Adjust the short biography if needed.
5. Update education, experience, and skills.

### `data/projects.ts`

1. Confirm all project statistics.
2. Replace the third project with another project when you have a stronger example.
3. Add report, map, or GitHub links to each project.

### Project images

Replace these files while keeping the same filenames:

- `public/project-zaanstad.svg`
- `public/project-greenhouse.svg`
- `public/project-data.svg`

PNG, JPG, WebP, or SVG files all work. If you change the filename, also update the `image` field in `data/projects.ts`.

## Optional CV PDF

The current Resume button opens a printable web resume. To offer a PDF download later:

1. Put your PDF in `public/Yunsu_Jang_CV.pdf`.
2. Add a download link wherever you want:

```tsx
<a href="/Yunsu_Jang_CV.pdf" download>Download CV</a>
```

## Brand colors

At the top of `app/globals.css`, edit the CSS variables under `:root`. The primary green is `--accent`.
