import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './composables/**/*.{js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': '#1A4D2E',
        'primary-dark': '#00361A',
        'field-green': '#426920',
        'field-tint': '#BFEE95',
        'harvest-cream': '#F5EFE6',
        'harvest-tan': '#EAE0D0',
        'turban-crimson': '#9B2226',
        surface: '#FAF9F5',
        'surface-card': '#FFFFFF',
        ink: '#191C19',
        'ink-muted': '#414942',
        'outline-variant': '#C1C9BF',
      },
      fontFamily: {
        serif: ['Gelasio', 'Georgia', 'serif'],
        sans: ['Merriweather Sans', 'system-ui', 'sans-serif'],
        mono: ['Source Code Pro', 'monospace'],
      },
      boxShadow: {
        'warm-sm': '0 4px 16px -2px rgba(26, 77, 46, 0.06), 0 1px 4px -1px rgba(25, 28, 25, 0.04)',
        'warm-md': '0 14px 32px -6px rgba(26, 77, 46, 0.12), 0 4px 10px -2px rgba(25, 28, 25, 0.05)',
        'warm-lg': '0 24px 48px -12px rgba(26, 77, 46, 0.16), 0 8px 16px -4px rgba(25, 28, 25, 0.06)',
      },
    },
  },
  plugins: [],
} satisfies Config
