# My personal site

Built with [Astro](https://astro.build), published free on GitHub Pages at
https://jacknguyen.xyz (domain registered at Cloudflare; DNS records there point to GitHub Pages).

## Preview on your computer

```
npm run dev
```

Open http://localhost:4321. Pages update as you save files. Press Ctrl+C to stop.

## Write a post

Add a file to `src/content/blog/`, for example `my-trip.md`:

```
---
title: 'My trip'
description: 'One line about the post.'
pubDate: '2026-12-20'
heroImage: '../../photos/2026-12-20-the-view.jpg'   # optional
---

Write the post here in Markdown.

![Describe the photo](../../photos/2026-12-20-the-view.jpg)
```

## Add photos

Drop JPG, PNG or WebP files into `src/photos/`. Name them with the date first, for example
`2026-12-20-the-view.jpg`: the date sets the order, and the rest becomes the caption ("The view").
iPhone HEIC photos must be exported as JPEG first.

**Privacy:** the repository is public, so the original photo files can be downloaded by anyone.
`npm run dev`, `npm run build` and `npm run clean-photos` strip hidden location and camera data
from every picture and shrink very large ones. A check before each commit blocks any photo that
still has that data.

## Publish

Commit and push to the `main` branch. GitHub rebuilds and publishes the site in about a minute:

```
git add .
git commit -m "New post"
git push
```

## Make it yours

- Name, description and GitHub link: `src/consts.ts`
- Home page introduction (the two paragraphs at the top): `src/pages/index.astro`
- The line under a post's title, on the post and in lists: the post's `description`
- About page: `src/pages/_about.astro` (hidden: the underscore keeps it off the site; rename it to `about.astro` and add the About link back in `src/components/Header.astro` to show it)
- Colors: the two blocks at the top of `src/styles/global.css` (light, then dark; the site follows the visitor's device setting)
- Fonts: Newsreader and Inter, files in `src/assets/fonts`, set up in `astro.config.mjs`
- The frame every page shares (header, footer): `src/layouts/Base.astro`
