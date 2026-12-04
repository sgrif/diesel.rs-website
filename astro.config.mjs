// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import rehypeExternalLinks from 'rehype-external-links';
import starlightChangelogs from 'starlight-changelogs';
import { titleLinkPlugin } from './src/plugins/ec-title-link.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://diesel.rs',
	output: 'static',
	// github pages somehow doesn't like the _astro folder
	// so we configure starlight/astro to not use that folder
	build: {
	   assets: 'static',
	},
	vite: {
          build: {
            rollupOptions: {
              output: {
                // path names relative to `outDir`
                entryFileNames: 'js/[name]-[hash].js',
                chunkFileNames: 'js/chunks/[name]-[hash].js',
                assetFileNames: 'static/[name]-[hash][extname]',
              },
            },
          },
	},
	integrations: [
		starlight({
			title: 'DIESEL',
			favicon: '/images/diesel_logo_favicon_32.png',
			logo: {
				src: '/public/images/diesel_logo_favicon.png',
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/diesel-rs/diesel' }],
			sidebar: [
				{
					label: 'Guides to Diesel',
					items: [
						{ label: 'Overview', link: '/guides/' },
						{ label: 'Getting Started', link: '/guides/getting-started/' },
						{ label: 'All About Selects', link: '/guides/all-about-selects/' },
						{ label: 'All About Updates', link: '/guides/all-about-updates/' },
						{ label: 'All About Inserts', link: '/guides/all-about-inserts/' },
						{ label: 'Relations', link: '/guides/relations/' },
						{ label: 'Composing Applications with Diesel', link: '/guides/composing-applications/' },
						{ label: 'Schema in Depth', link: '/guides/schema-in-depth/' },
						{ label: 'SQLite-specific features', link: '/guides/sqlite-features/' },
						{ label: 'Extending Diesel', link: '/guides/extending-diesel/' },
						{ label: 'Configuring Diesel CLI', link: '/guides/configuring-diesel-cli/' },
						{ label: 'Diesel 2.0 migration guide', link: '/guides/migration-guide/' },
					]
				},
				{
					label: 'News',
					items: [
						{ label: 'News', link: '/news/' },
						{ label: 'Diesel 2.4.0', link: '/news/2_4_0_release' },
						{ label: 'Diesel 2.3.0', link: '/news/2_3_0_release' },
						{ label: 'Diesel 2.2.0', link: '/news/2_2_0_release' },
						{ label: 'Diesel 2.1.0', link: '/news/2_1_0_release' },
						{ label: 'Diesel 2.0.0', link: '/news/2_0_0_release' },
					]
				},
				{
					label: 'API Docs',
					items: [{autogenerate: { directory: 'api_docs' }}],
				},
				{
					label: 'Changelog',
					link: '/changelog/',
				},
				{
					label: 'Compare Diesel',
                    items: [{ autogenerate: { directory: 'compare' }}],
				},
			],
			components: {
				// This replaces the SocialIcons area with custom component
				SocialIcons: './src/components/Header.astro',
				// Override ThemeProvider to set dark theme as default
				ThemeProvider: './src/components/ThemeProvider.astro',
				// Add a mobile menu with the top-level links to the header
				Header: './src/components/SiteHeader.astro',
				// Show the publish date below the title of news posts
				PageTitle: './src/components/PageTitle.astro',
			},
			customCss: ['./src/assets/css/main.css'],
			plugins: [starlightChangelogs()],
			expressiveCode: {
				plugins: [titleLinkPlugin()],
			},
			head: [{
				// Let browsers and feed readers discover the news feed
				tag: 'link',
				attrs: {
					rel: 'alternate',
					type: 'application/rss+xml',
					title: 'Diesel News',
					href: '/news/rss.xml',
				},
			}, {
				tag: 'script',
				attrs: {
					defer: true,
					src: 'https://umami.weiznich.de/script.js',
					"data-website-id": 'cbfc6769-b0b4-4256-9fbc-f5c053b55bed',
				}
			}],
		}),
	],
	markdown: {
		rehypePlugins: [
			[
				rehypeExternalLinks,
				{
					target: '_blank',
					rel: ['nofollow', 'noopener', 'noreferrer']
				}
			],
		],
	},
});
