// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://rnracing.org',
	outDir: 'docs',
	redirects: {
		'/reveal': '/design',
		'/crew': '/org-chart',
		'/timeline': '/the-timeline',
		'/community': '/the-community',
		'/press-releases': '/press-release',
		'/press-releases/[slug]': '/press-release/[slug]',
	},
	vite: {
		optimizeDeps: {
			include: ['three', 'three/addons/loaders/SVGLoader.js', 'gsap', 'canvas-confetti'],
		},
	},
});
