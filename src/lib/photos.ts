import type { ImageMetadata } from 'astro';

// Every picture in src/photos/ appears in the gallery, newest first.
// Name files like "2026-12-13-sunset-at-the-lake.jpg": the date at the start
// sets the order, and the rest becomes the caption ("Sunset at the lake").
const files = import.meta.glob<{ default: ImageMetadata }>(
	'../photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
	{ eager: true },
);

export interface Photo {
	id: string;
	image: ImageMetadata;
	caption: string;
	date?: Date;
}

export function getPhotos(): Photo[] {
	return Object.entries(files)
		.map(([path, mod]) => {
			const name = path.split('/').pop()!.replace(/\.[^.]+$/, '');
			const match = name.match(/^(\d{4}-\d{2}-\d{2})[-_ ]?(.*)$/);
			const rest = (match ? match[2] : name).replace(/[-_]+/g, ' ').trim();
			return {
				id: name,
				image: mod.default,
				caption: rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : '',
				date: match ? new Date(`${match[1]}T12:00:00Z`) : undefined,
			};
		})
		.sort((a, b) => b.id.localeCompare(a.id));
}
