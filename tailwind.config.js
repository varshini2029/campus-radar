/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: '#0A0E14',
        panel: '#121924',
        panelRaised: '#1A2330',
        gridline: '#223040',
        gridlineSoft: '#1a2431',
        sweep: '#39FF88',
        sweepDim: '#1f8a52',
        amber: '#FFB347',
        danger: '#FF5C5C',
        textPrimary: '#E8EEF2',
        textMuted: '#7C8B9B',
        textFaint: '#4B5A6B',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
