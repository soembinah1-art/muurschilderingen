// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Netlify sets URL to the site's primary address during a build.
	// Replace this with the real domain once it is known.
	site: process.env.URL ?? 'http://localhost:4321',
});
