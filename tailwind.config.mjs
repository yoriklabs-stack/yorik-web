/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#FBFBF9',
        linen: '#F2F0EB',
        sand: '#E8E5DD',
        rule: '#E3E0D8',
        'rule-strong': '#C7C2B5',
        ink: '#141413',
        slate: '#4E4D49',
        stone: '#6B6A63',
        cobalt: {
          DEFAULT: '#1D4ED8',
          deep: '#1E3A8A',
          soft: '#EFF4FF',
        },
        sage: {
          DEFAULT: '#166534',
          soft: '#ECFDF3',
          rule: '#BBF7D0',
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Cambria', 'serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
