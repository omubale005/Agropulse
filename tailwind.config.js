/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary - Forest Green
        'primary': '#386631',
        'primary-fixed': '#b9eeab',
        'primary-dim': '#2d5927',
        'on-primary': '#d2ffc4',
        'on-primary-fixed': '#1a4716',
        'on-primary-fixed-variant': '#376430',
        'on-primary-container': '#2d5a27',
        'primary-container': '#b9eeab',
        'primary-fixed-dim': '#abdf9e',

        // Secondary - Terracotta Brown
        'secondary': '#7a532a',
        'secondary-fixed': '#fcc895',
        'secondary-dim': '#6c4820',
        'secondary-fixed-dim': '#edba88',
        'on-secondary': '#fff0e5',
        'on-secondary-fixed': '#4d2d07',
        'on-secondary-fixed-variant': '#6e4921',
        'on-secondary-container': '#634018',
        'secondary-container': '#fcc895',

        // Tertiary - Sage/Utility
        'tertiary': '#5a5e42',
        'tertiary-fixed': '#f6fad5',
        'tertiary-dim': '#4e5237',
        'tertiary-fixed-dim': '#e7ebc7',
        'on-tertiary': '#f2f6d1',
        'on-tertiary-fixed': '#494e33',
        'on-tertiary-fixed-variant': '#666a4e',
        'on-tertiary-container': '#5b6044',
        'tertiary-container': '#f6fad5',

        // Surfaces - Tonal Layering
        'surface': '#f6f7ef',
        'surface-dim': '#d2d6cb',
        'surface-bright': '#f6f7ef',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f0f2e9',
        'surface-container': '#e7e9e0',
        'surface-container-high': '#e1e4da',
        'surface-container-highest': '#dbded4',
        'surface-variant': '#dbded4',
        'surface-tint': '#386631',

        // On-Surface
        'on-surface': '#2d2f2a',
        'on-surface-variant': '#5a5c56',
        'inverse-surface': '#0c0f0b',
        'inverse-on-surface': '#9c9e97',

        // Error
        'error': '#b02500',
        'error-dim': '#b92902',
        'error-container': '#f95630',
        'on-error': '#ffefec',
        'on-error-container': '#520c00',

        // Background
        'background': '#f6f7ef',
        'on-background': '#2d2f2a',

        // Utility
        'outline': '#757871',
        'outline-variant': '#acaea7',
        'inverse-primary': '#b9eeab',
      },
      fontFamily: {
        'headline': ['Manrope', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'label': ['Inter', 'sans-serif'],
      },
      fontSize: {
        // Display
        'display-lg': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['2.8rem', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'display-sm': ['2.2rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],

        // Headline
        'headline-lg': ['2rem', { lineHeight: '1.3', letterSpacing: '0' }],
        'headline-md': ['1.75rem', { lineHeight: '1.4', letterSpacing: '0' }],
        'headline-sm': ['1.5rem', { lineHeight: '1.5', letterSpacing: '0' }],

        // Title
        'title-lg': ['1.375rem', { lineHeight: '1.5', letterSpacing: '0' }],
        'title-md': ['1rem', { lineHeight: '1.5', letterSpacing: '0.009em' }],
        'title-sm': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.007em' }],

        // Body
        'body-lg': ['1rem', { lineHeight: '1.5', letterSpacing: '0.031em' }],
        'body-md': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.025em' }],
        'body-sm': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.04em' }],

        // Label
        'label-lg': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.05em' }],
        'label-md': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.05em' }],
        'label-sm': ['0.6875rem', { lineHeight: '1.5', letterSpacing: '0.05em' }],
      },
      borderRadius: {
        'DEFAULT': '0.25rem',
        'sm': '0.375rem',
        'md': '0.75rem',
        'lg': '0.5rem',
        'xl': '1.5rem',
        'full': '9999px',
      },
      boxShadow: {
        'none': 'none',
        'ambient': '0 12px 40px rgba(45, 47, 42, 0.06)',
        'elevation-1': '0 2px 8px rgba(45, 47, 42, 0.08)',
        'elevation-2': '0 4px 16px rgba(45, 47, 42, 0.1)',
        'elevation-3': '0 8px 24px rgba(45, 47, 42, 0.12)',
      },
      backdropBlur: {
        'DEFAULT': '20px',
      },
      spacing: {
        'xs': '0.5rem',
        'sm': '1rem',
        'md': '1.5rem',
        'lg': '2rem',
        'xl': '2.5rem',
        '2xl': '3rem',
      },
    },
  },
  plugins: [],
}
