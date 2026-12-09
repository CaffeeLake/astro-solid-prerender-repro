import { defineConfig } from 'astro/config';
import solid from '@astrojs/solid-js';

// Default static output, no adapter: every route is prerendered.
export default defineConfig({
	integrations: [solid()],
});
