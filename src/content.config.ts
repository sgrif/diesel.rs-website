import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { changelogsLoader } from 'starlight-changelogs/loader';


export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema({
		extend: z.object({
			// Publish date, only set on news posts
			date: z.coerce.date().optional(),
		}),
	}) }),
	changelogs: defineCollection({
		loader: changelogsLoader([
			{
				provider: 'github',
				base: 'changelog',
				owner: 'diesel-rs',
				repo: 'diesel',
			},
		]),
	}),
};
