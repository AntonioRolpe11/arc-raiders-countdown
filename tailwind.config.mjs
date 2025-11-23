import { defineConfig } from 'tailwindcss';

export default defineConfig({
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,mdx,md}'],
  theme: {
    extend: {
      colors: {
        arc: {
          cyan: '#00f3ff',
          lime: '#7dff3f',
          amber: '#ffb000',
          red: '#ff4020',
        },
      },
    },
  },
  plugins: [],
});
