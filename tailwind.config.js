/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#050816',
        cyanGlow: '#4df6ff',
        neonGreen: '#76ff7a',
        pulsePurple: '#8b5cf6',
        deepBlue: '#112240',
      },
      fontFamily: {
        orbitron: ['"Sora"', 'sans-serif'],
        inter: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(77, 246, 255, 0.2)',
        neon: '0 0 24px rgba(118, 255, 122, 0.35)',
      },
      backgroundImage: {
        'radial-tech':
          'radial-gradient(circle at top, rgba(77, 246, 255, 0.12), transparent 32%), radial-gradient(circle at bottom, rgba(139, 92, 246, 0.14), transparent 28%)',
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        scan: 'scan 6s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', filter: 'blur(0px)' },
          '50%': { opacity: '1', filter: 'blur(2px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-120%)' },
          '100%': { transform: 'translateY(280%)' },
        },
      },
    },
  },
  plugins: [],
};
