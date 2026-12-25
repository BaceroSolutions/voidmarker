import { defineConfig, fontProviders } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://bacerosolutions.com',
	// The old single-page docs moved to the Starlight docs.
	redirects: {
		'/mepopeningmarker/docs': '/docs/mepopeningmarker/',
		// Guides renamed to the brand vocabulary: opening, never void.
		'/docs/mepopeningmarker/guides/mark-intersections': '/docs/mepopeningmarker/guides/mark-openings/',
		'/docs/mepopeningmarker/guides/combine-voids': '/docs/mepopeningmarker/guides/combine-openings/',
	},
	// Brand type: IBM Plex Sans and Mono, downloaded at build time and served from this site.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'IBM Plex Sans',
			cssVariable: '--font-sans',
			weights: [400, 500, 600],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'IBM Plex Mono',
			cssVariable: '--font-mono',
			weights: [400, 500],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['ui-monospace', 'Menlo', 'monospace'],
		},
	],
	integrations: [
		starlight({
			title: 'MEP Opening Marker',
			logo: {
				light: './src/assets/brand/mep-opening-marker-lockup-colour.svg',
				dark: './src/assets/brand/mep-opening-marker-lockup-dark.svg',
				replacesTitle: true,
			},
			favicon: '/favicon.svg',
			// Brand colours, type and square corners; see src/styles/docs.css.
			customCss: ['./src/styles/docs.css'],
			components: {
				Head: './src/components/DocsHead.astro',
				ThemeSelect: './src/components/DocsThemeToggle.astro',
				Footer: './src/components/DocsFooter.astro',
				// Social links from src/social.ts, with an Autodesk icon Starlight lacks.
				SocialIcons: './src/components/DocsSocialIcons.astro',
			},
			expressiveCode: {
				styleOverrides: { borderRadius: '0' },
			},
			sidebar: [
				{ label: 'Overview', slug: 'docs/mepopeningmarker' },
				{
					label: 'Getting started',
					items: [
						{ label: 'Installation', slug: 'docs/mepopeningmarker/getting-started/installation' },
						{ label: 'Quick start', slug: 'docs/mepopeningmarker/getting-started/quick-start' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Mark openings', slug: 'docs/mepopeningmarker/guides/mark-openings' },
						{ label: 'Combine openings', slug: 'docs/mepopeningmarker/guides/combine-openings' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'Settings', slug: 'docs/mepopeningmarker/reference/settings' },
						{ label: 'Troubleshooting and FAQ', slug: 'docs/mepopeningmarker/troubleshooting' },
						{ label: 'Changelog', slug: 'docs/mepopeningmarker/changelog' },
					],
				},
			],
		}),
	],

});
