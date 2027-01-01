# Jothan Cardozo portfolio

Use Node 24. From this directory run `npm ci`, then `npm run dev`. Use `npm run check` for diagnostics, `npm run build` to generate dist, and `npm run preview` to inspect the production build.

## Cloudflare Pages

Commit this folder's contents at the repository root, replacing the old static site. Remove obsolete root index.html and styles.css. Keep package-lock.json. Set Node 24 using NODE_VERSION=24 if the host ignores .node-version. Build with `npm run build` and publish `dist`. Leave root directory blank. The standalone HTML preview is for local review only.

## Writing

Create src/content/posts/my-first-post.md with the following content.

```md
---
title: My first post
description: A short summary for the homepage.
draft: true
---

## My first section

Write here.
```

Remove draft or set it to false to publish on the next build. The filename determines the URL. Use .mdx for components. Optional fields include section (writing or projects), art (notes, camera or pose), order (lower first), category, label and detail. See src/content.config.ts. For layout and contact links edit src/layouts/Layout.astro and src/pages/index.astro. The original CSS is in src/styles/global.css alongside Tailwind imports.

Before publishing, review the sample articles, verify the domain email and replace the placeholder portrait when ready.
