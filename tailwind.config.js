/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      colors: {
        sunny: {
          light: '#ffe066',
          DEFAULT: '#ffb347',
          dark: '#ff8c00',
        },
        cloudy: {
          light: '#d4e4ff',
          DEFAULT: '#a8c5ff',
          dark: '#7aa3e5',
        },
        rainy: {
          light: '#7ab8f5',
          DEFAULT: '#4a90d9',
          dark: '#2c5f8a',
        },
        thunder: {
          light: '#d4a5ff',
          DEFAULT: '#9b59b6',
          dark: '#6c3483',
        },
        pixel: {
          bg: '#1a1a2e',
          bgLight: '#16213e',
          border: '#0f3460',
          accent: '#e94560',
        },
      },
      animation: {
        'pixel-scroll': 'pixelScroll 20s linear infinite',
        'pixel-blink': 'pixelBlink 1s step-end infinite',
        'pixel-shake': 'pixelShake 0.3s ease-in-out',
        'rain-drop': 'rainDrop 1s linear infinite',
        'lightning': 'lightning 0.5s ease-in-out infinite',
        'sun-spin': 'sunSpin 8s linear infinite',
        'cloud-float': 'cloudFloat 3s ease-in-out infinite',
        'tree-bend': 'treeBend 0.6s ease-in-out infinite alternate',
        'typhoon-red-flash': 'typhoonRedFlash 0.8s ease-in-out infinite',
        'sand-overlay': 'sandOverlay 3s ease-in-out infinite',
        'sand-particle': 'sandParticle 2s linear infinite',
        'hail-bounce': 'hailBounce 0.5s ease-in-out infinite',
        'hail-fall': 'hailFall 1s linear infinite',
        'extreme-highlight': 'extremeHighlight 2s ease-in-out',
        'typhoon-cloud-spin': 'typhoonCloudSpin 4s linear infinite',
      },
      keyframes: {
        pixelScroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pixelBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        pixelShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-2px)' },
          '75%': { transform: 'translateX(2px)' },
        },
        rainDrop: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(10px)', opacity: '0' },
        },
        lightning: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        sunSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        cloudFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        treeBend: {
          '0%': { transform: 'rotate(-25deg)', transformOrigin: 'bottom center' },
          '100%': { transform: 'rotate(15deg)', transformOrigin: 'bottom center' },
        },
        typhoonRedFlash: {
          '0%, 100%': { borderColor: '#e53e3e', boxShadow: '0 0 0 4px #e53e3e' },
          '50%': { borderColor: '#fc8181', boxShadow: '0 0 0 4px #fc8181, 0 0 20px #e53e3e' },
        },
        sandOverlay: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.6' },
        },
        sandParticle: {
          '0%': { transform: 'translate(0, 0)', opacity: '0.8' },
          '100%': { transform: 'translate(60px, 20px)', opacity: '0.2' },
        },
        hailBounce: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-4px) scale(1.1)' },
        },
        hailFall: {
          '0%': { transform: 'translateY(-10px)', opacity: '1' },
          '100%': { transform: 'translateY(30px)', opacity: '0' },
        },
        extremeHighlight: {
          '0%, 100%': { boxShadow: 'none' },
          '10%, 30%, 50%, 70%, 90%': { boxShadow: '0 0 0 4px #ffd700, 0 0 30px #ffd700' },
          '20%, 40%, 60%, 80%': { boxShadow: 'none' },
        },
        typhoonCloudSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
