module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./components/**/*.{html,js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Healing Green
        primary: {
          DEFAULT: "#2D7D32", // green-700
          50: "#E8F5E8", // green-50
          100: "#C8E6C9", // green-100
          200: "#A5D6A7", // green-200
          300: "#81C784", // green-300
          400: "#66BB6A", // green-400
          500: "#4CAF50", // green-500
          600: "#43A047", // green-600
          700: "#2D7D32", // green-700
          800: "#2E7D32", // green-800
          900: "#1B5E20", // green-900
        },
        // Secondary Colors - Warm Guidance
        secondary: {
          DEFAULT: "#F57C00", // orange-600
          50: "#FFF3E0", // orange-50
          100: "#FFE0B2", // orange-100
          200: "#FFCC80", // orange-200
          300: "#FFB74D", // orange-300
          400: "#FFA726", // orange-400
          500: "#FF9800", // orange-500
          600: "#F57C00", // orange-600
          700: "#EF6C00", // orange-700
          800: "#E65100", // orange-800
          900: "#BF360C", // orange-900
        },
        // Accent Colors - Reliable Information
        accent: {
          DEFAULT: "#1976D2", // blue-700
          50: "#E3F2FD", // blue-50
          100: "#BBDEFB", // blue-100
          200: "#90CAF9", // blue-200
          300: "#64B5F6", // blue-300
          400: "#42A5F5", // blue-400
          500: "#2196F3", // blue-500
          600: "#1E88E5", // blue-600
          700: "#1976D2", // blue-700
          800: "#1565C0", // blue-800
          900: "#0D47A1", // blue-900
        },
        // Background Colors
        background: "#FAFAFA", // gray-50
        surface: "#FFFFFF", // white
        // Text Colors
        text: {
          primary: "#212121", // gray-800
          secondary: "#616161", // gray-600
        },
        // Status Colors
        success: {
          DEFAULT: "#388E3C", // green-600
          50: "#E8F5E8", // green-50
          100: "#C8E6C9", // green-100
        },
        warning: {
          DEFAULT: "#F9A825", // yellow-600
          50: "#FFFDE7", // yellow-50
          100: "#FFF9C4", // yellow-100
        },
        error: {
          DEFAULT: "#D32F2F", // red-700
          50: "#FFEBEE", // red-50
          100: "#FFCDD2", // red-100
        },
        // Border Colors
        border: {
          DEFAULT: "#E0E0E0", // gray-300
          light: "#F5F5F5", // gray-100
        },
      },
      fontFamily: {
        // Headlines: Inter
        headline: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        // Body: Source Sans Pro
        body: ['Source Sans Pro', 'sans-serif'],
        // CTAs: Inter Medium
        cta: ['Inter', 'sans-serif'],
        // Accents: Merriweather
        accent: ['Merriweather', 'serif'],
        // Additional font families
        inter: ['Inter', 'sans-serif'],
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        merriweather: ['Merriweather', 'serif'],
      },
      fontSize: {
        // Responsive typography scale
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      spacing: {
        // Generous spacing for health interfaces
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      boxShadow: {
        // Minimal depth shadows
        'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'modal': '0 4px 16px rgba(0, 0, 0, 0.15)',
        'gentle': '0 1px 3px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        // Soft, approachable corners
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      transitionDuration: {
        // Gentle transitions
        '300': '300ms',
      },
      transitionTimingFunction: {
        // Ease-out for health interfaces
        'gentle': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      animation: {
        // Subtle animations for health contexts
        'fade-in': 'fadeIn 300ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}