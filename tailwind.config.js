/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    screens: {
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          '"Fira Sans"',
          '"Droid Sans"',
          '"Helvetica Neue"',
          'sans-serif',
        ],
        display: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        primary: {
          DEFAULT: '#e8a40f',
          foreground: '#12161c',
        },
        background: {
          DEFAULT: '#f5f6f8',
          dark: '#0b0d11',
        },
        foreground: {
          DEFAULT: '#12161c',
          dark: '#eef1f5',
        },
        muted: {
          DEFAULT: '#ebeff4',
          foreground: '#5a6575',
          dark: '#151922',
          'foreground-dark': '#9aa4b5',
        },
        border: {
          DEFAULT: '#e2e7ee',
          dark: '#262d3a',
        },
        input: {
          DEFAULT: '#ffffff',
          dark: '#181d27',
        },
        ring: {
          DEFAULT: '#e8a40f',
          dark: '#f0b429',
        },
        card: {
          DEFAULT: '#ffffff',
          dark: '#11151d',
        },
        'card-foreground': {
          DEFAULT: '#12161c',
          dark: '#eef1f5',
        },
        ink: {
          DEFAULT: '#12161c',
          soft: '#1c2430',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#ffffff',
        },
        success: {
          DEFAULT: '#10b981',
          foreground: '#ffffff',
        },
        warning: {
          DEFAULT: '#f59e0b',
          foreground: '#ffffff',
        },
        info: {
          DEFAULT: '#3b82f6',
          foreground: '#ffffff',
        },
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(15 20 25 / 0.05)',
        'DEFAULT': '0 1px 3px 0 rgb(15 20 25 / 0.08), 0 1px 2px -1px rgb(15 20 25 / 0.08)',
        'md': '0 8px 16px -6px rgb(15 20 25 / 0.12)',
        'lg': '0 16px 32px -10px rgb(15 20 25 / 0.16)',
        'xl': '0 24px 48px -12px rgb(15 20 25 / 0.18)',
        'dark': '0 1px 3px 0 rgb(0 0 0 / 0.4)',
        'dark-md': '0 8px 16px -6px rgb(0 0 0 / 0.45)',
        'dark-lg': '0 16px 32px -10px rgb(0 0 0 / 0.5)',
        'dark-xl': '0 24px 48px -12px rgb(0 0 0 / 0.55)',
      },
    },
  },
  plugins: [],
}
