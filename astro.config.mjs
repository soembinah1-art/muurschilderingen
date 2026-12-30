// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Netlify sets URL to the site's primary address during a build.
	// Replace this with the real domain once it is known.
	site: process.env.URL ?? 'http://localhost:4321',
	// Downloaded at build time and served from our own domain.
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Dela Gothic One',
			cssVariable: '--font-display',
			weights: [400],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['Arial Black', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Albert Sans',
			cssVariable: '--font-body',
			weights: ['400 700'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
	],
});
