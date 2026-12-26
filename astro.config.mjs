// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://rnracing.org',
	outDir: 'docs',
	redirects: {
		'/reveal': '/the-dojo',
		'/design': '/the-dojo',
		'/crew': '/the-crew',
		'/org-chart': '/the-crew',
		'/timeline': '/the-timeline',
		'/community': '/the-community',
		'/press-releases': '/press-release',
		'/press-releases/[slug]': '/press-release/[slug]',
		'/investors-faq': '/investors',
		'/the-store': '/store',
	},
	vite: {
		optimizeDeps: {
			include: ['three', 'three/addons/loaders/SVGLoader.js', 'gsap', 'canvas-confetti'],
		},
	},
});
