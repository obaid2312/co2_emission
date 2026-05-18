/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6FCF97',
          dark: '#4FAE7A',
          light: '#A8E0BD',
        },
        eco: {
          mint: '#E8F8EF',
          sage: '#D6EFE0',
          leaf: '#2F855A',
          ink: '#1F2937',
          muted: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        soft: '0 12px 32px -16px rgba(47,133,90,0.25)',
        glass: '0 8px 32px 0 rgba(31,38,135,0.08)',
        hover: '0 18px 40px -18px rgba(47,133,90,0.45)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200px 0' },
          '100%': { backgroundPosition: 'calc(200px + 100%) 0' },
        },
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'float-medium': 'float 5s ease-in-out infinite',
        'fade-up': 'fadeUp .6s ease-out both',
        shimmer: 'shimmer 1.6s linear infinite',
      },
      backgroundImage: {
        'eco-gradient': 'linear-gradient(135deg, #E8F8EF 0%, #FFFFFF 50%, #D6EFE0 100%)',
        'eco-hero': 'radial-gradient(1200px 600px at 10% -10%, rgba(111,207,151,0.35), transparent 60%), radial-gradient(1000px 500px at 110% 10%, rgba(168,224,189,0.45), transparent 60%)',
      },
    },
  },
  plugins: [],
};
