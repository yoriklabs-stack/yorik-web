/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        yorik: {
          bg: '#07080B',
          surface: '#0D1017',
          'surface-elevated': '#131722',
          border: '#1E2433',
          'border-bright': '#313B52',
          text: '#F4F6FA',
          muted: '#A3ACBE',
          subtle: '#828DA4',
          accent: {
            DEFAULT: '#38BDF8',
            hover: '#7DD3FC',
            strong: '#0EA5E9',
            ink: '#04121D',
          },
          teal: '#2DD4BF',
          blue: '#60A5FA',
          green: '#34D399',
          amber: '#FBBF24',
          rose: '#FB7185',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(255, 255, 255, 0.04) inset, 0 12px 32px -16px rgba(0, 0, 0, 0.7)',
        'card-hover': '0 1px 0 0 rgba(255, 255, 255, 0.08) inset, 0 20px 44px -18px rgba(0, 0, 0, 0.8)',
      },
    },
  },
  plugins: [],
};
