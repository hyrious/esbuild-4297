import { defineConfig } from 'vite'

export default defineConfig({
	build: {
		lib: {
			entry: 'index.js',
			formats: ['iife'],
			name: 'Foo',
		},
		minify: false,
		target: 'es2017'
	}
})
