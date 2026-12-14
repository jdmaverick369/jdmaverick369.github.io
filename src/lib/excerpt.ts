// Builds a short plain-text preview from the start of a post's Markdown.
export function excerpt(markdown: string | undefined, maxLength = 320): string {
	if (!markdown) return '';
	const paragraphs = markdown
		.split(/\r?\n\s*\r?\n/)
		.map((p) => p.trim())
		.filter((p) => p && !/^(#|!\[|<|```|---|import |export )/.test(p))
		.map((p) =>
			p
				.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
				.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
				.replace(/[*_`>]+/g, '')
				.replace(/\s+/g, ' ')
				.trim(),
		)
		.filter(Boolean);
	let text = '';
	for (const p of paragraphs) {
		text = text ? `${text} ${p}` : p;
		if (text.length >= maxLength * 0.75) break;
	}
	if (text.length <= maxLength) return text;
	const cut = text.slice(0, maxLength);
	return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}…`;
}
