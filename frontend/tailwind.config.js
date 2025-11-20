/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          primary: '#0075A9',
          secondary: '#00C4CC',
          background: '#E8F9FF',
          surface: '#F9FAFC',
          textPrimary: '#1C1C1C'
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      borderRadius: {
        'xl': '25px',
        '2xl': '30px',
      },
      boxShadow: {
        'medical': '0 8px 32px rgba(0, 117, 169, 0.12)',
        'medical-lg': '0 20px 50px rgba(0, 117, 169, 0.15)',
        'glow': '0 0 30px rgba(0, 196, 204, 0.2)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'ecg': 'ecg 1s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 30px rgba(0, 196, 204, 0.2)' },
          '50%': { boxShadow: '0 0 50px rgba(0, 196, 204, 0.4)' },
        },
        ecg: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        }
      }
    },
  },
  plugins: [],
}
