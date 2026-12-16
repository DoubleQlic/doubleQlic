// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	fonts: [
		{
			name: 'Space Grotesk',
			cssVariable: '--font-display',
			provider: fontProviders.google(),
			weights: [400, 500, 600, 700],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['Helvetica', 'Arial', 'sans-serif'],
		},
		{
			name: 'Instrument Sans',
			cssVariable: '--font-sans',
			provider: fontProviders.google(),
			weights: [400, 500, 600],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			name: 'JetBrains Mono',
			cssVariable: '--font-mono',
			provider: fontProviders.google(),
			weights: [400, 500],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
