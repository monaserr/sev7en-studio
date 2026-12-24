/** @type {import('tailwindcss').Config} */
// Colours resolve through CSS variables so the dark/light theme toggle in
// src/index.css re-skins every utility class at once.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        bg2: 'var(--bg2)',
        panel: 'var(--panel)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        card: 'var(--card)',
        cardink: 'var(--card-ink)',
        accent: 'var(--accent)',
        accentink: 'var(--accent-ink)',
        err: 'var(--err)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Manrope', '-apple-system', '"Segoe UI"', 'Helvetica', 'Arial', 'sans-serif'],
        script: ['"Pinyon Script"', '"Snell Roundhand"', 'cursive'],
      },
      transitionTimingFunction: {
        sev: 'cubic-bezier(.22,.8,.24,1)',
      },
      maxWidth: {
        site: '1440px',
      },
    },
  },
  plugins: [],
};
