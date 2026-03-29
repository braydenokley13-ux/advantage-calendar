import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        advantage: {
          yellow: '#F0B429',
          'yellow-light': '#FDE68A',
          'yellow-dark': '#D97706',
          black: '#0A0A0A',
          gray: '#F5F5F4',
        },
      },
      fontFamily: {
        serif: ['var(--font-dm-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
