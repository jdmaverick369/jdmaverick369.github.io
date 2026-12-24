// Rough reading time for a post, from the word count of its Markdown.
export function readingMinutes(markdown: string | undefined): number {
	const words = (markdown ?? '').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 230));
}
