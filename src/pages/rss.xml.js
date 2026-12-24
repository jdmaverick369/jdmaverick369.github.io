import { getCollection } from 'astro:content';
import { articles } from '../articles';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const posts = await getCollection('blog');
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: [
			...articles.map(post => ({ ...post.data, link: `/articles/${post.id}/` })),
			...posts.map(post => ({ ...post.data, link: `/blog/${post.id}/` })),
		].sort((a,b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
	});
}
