---
title: 'Hello, world'
description: 'My first post, and how to write the next one.'
pubDate: '2026-12-13'
---

This is a sample post. Replace it with your own, or delete this file.

## How to write a post

Make a new file in `src/content/blog/`, for example `my-trip.md`. The part between the `---` lines at the top is the post's title, a one-line description and its date. Everything below that is the post itself, written in Markdown:

- `**bold**` gives **bold**, and `*italic*` gives *italic*
- `## A heading` starts a new section
- `[a link](https://example.com)` makes [a link](https://example.com)

## Putting a photo in a post

Point at any picture in `src/photos/`. It's resized and compressed automatically:

![A sample photo](../../photos/2026-12-13-sample-photo.jpg)

To put a big photo at the top of a post, add `heroImage: '../../photos/your-photo.jpg'` to the lines at the top.
