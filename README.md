# Vamsi Krishna — Portfolio

A dark, premium, responsive developer portfolio built with Next.js App Router, React, TypeScript, Framer Motion and Lucide icons.

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Next.js settings and click **Deploy**.

Vercel automatically detects Next.js. No environment variables are required for this portfolio.

## Personal details to verify before publishing

- Confirm the dates and descriptions for both internships match your official records.
- Confirm the public project descriptions accurately represent your work.
- Add a public GitHub/demo URL for AI Emergency Corridor if available.
- Replace `metadataBase` in `app/layout.tsx` with your final deployed domain.
- The resume PDF is included in `public/` for the download link.

## Update content

Most page content is in `components/portfolio.tsx`. Update the `projects`, `skills`, experience timeline, email and social links there.

## Notes

- The contact CTA opens the visitor's email app using a `mailto:` link; it does not submit data to a server.
- Project artwork is CSS illustration, not a screenshot of the actual project UI.
- No unverified project metrics or unsupported claims have been added.
