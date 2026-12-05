import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

export default defineConfig({
	plugins: [
		react(),
		dts({
			include: [resolve(import.meta.dirname, 'src')],
			exclude: [
				resolve(import.meta.dirname, 'src/__tests__'),
				resolve(import.meta.dirname, 'src/**/*.test.ts'),
				resolve(import.meta.dirname, 'src/**/*.test.tsx'),
			],
			tsconfigPath: resolve(import.meta.dirname, 'tsconfig.json'),
		}),
	],
	build: {
		outDir: resolve(import.meta.dirname, 'dist'),
		emptyOutDir: true,
		lib: {
			entry: resolve(import.meta.dirname, 'src/index.ts'),
			formats: ['es'],
			fileName: () => 'index.mjs',
		},
		rollupOptions: {
			external: ['react', 'react-dom', 'react/jsx-runtime', 'reveal.js'],
		},
	},
});
