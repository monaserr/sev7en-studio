import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' + HashRouter (see src/main.jsx) so the built dist/ works from any
// static host or sub-path without server rewrites.
export default defineConfig({
  plugins: [react()],
  base: './',
});
