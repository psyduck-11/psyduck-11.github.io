import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // EDIT HERE: Replace with your GitHub Pages URL (e.g., https://your-username.github.io)
  site: 'https://github.com/psyduck-11/psyduck-11.github.io',
  // If deploying to a project repository (https://your-username.github.io/my-portfolio)
  // instead of a user site (https://your-username.github.io), uncomment the line below:
  // base: '/my-portfolio',
  vite: {
    plugins: [tailwindcss()],
  },
});
