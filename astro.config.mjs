// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://jacknguyen.xyz',
	integrations: [mdx(), sitemap()],
	// Both fonts are served from this site (files in src/assets/fonts, SIL Open Font License).
	fonts: [
		{
			// Headings and long-form reading.
			provider: fontProviders.local(),
			name: 'Newsreader',
			cssVariable: '--font-newsreader',
			fallbacks: ['Georgia', 'serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/newsreader-latin-wght-normal.woff2'],
						weight: '200 800',
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/newsreader-latin-wght-italic.woff2'],
						weight: '200 800',
						style: 'italic',
						display: 'swap',
					},
				],
			},
		},
		{
			// Navigation, dates and other small labels.
			provider: fontProviders.local(),
			name: 'Inter',
			cssVariable: '--font-inter',
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/inter-latin-wght-normal.woff2'],
						weight: '100 900',
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
