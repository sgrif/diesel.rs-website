// RSS feed for the news section, available at /news/rss.xml
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';

const parser = new MarkdownIt({ html: true });

export async function GET(context) {
	const posts = (await getCollection('docs', (entry) => entry.id.startsWith('news/') && entry.data.date))
		.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

	return rss({
		title: 'Diesel News',
		description: 'Release announcements for Diesel, the safe, extensible ORM and query builder for Rust',
		site: context.site,
		items: posts.map((post) => {
			const link = `/${post.id}/`;
			const postUrl = new URL(link, context.site);
			// Feed readers don't know the site's base URL, so rewrite relative
			// links (`/changelog.html`, `../changelog.html`, `#anchor`) to absolute ones
			const absolute = (attr) => (tagName, attribs) => ({
				tagName,
				attribs: attribs[attr] ? { ...attribs, [attr]: new URL(attribs[attr], postUrl).href } : attribs,
			});
			return {
				title: post.data.title,
				pubDate: post.data.date,
				link,
				content: sanitizeHtml(parser.render(post.body ?? ''), {
					allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
					transformTags: { a: absolute('href'), img: absolute('src') },
				}),
			};
		}),
	});
}
