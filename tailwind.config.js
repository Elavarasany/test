/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{html,js}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        success: '#166534', 'on-success': '#FFFFFF', 'success-container': '#DCFCE7', 'on-success-container': '#14532D',
        warning: '#92400E', 'on-warning': '#FFFFFF', 'warning-container': '#FEF3C7', 'on-warning-container': '#78350F',
        info: '#1E40AF', 'on-info': '#FFFFFF', 'info-container': '#DBEAFE', 'on-info-container': '#1E3A8A',
        'light-primary': '#F4B13B', 'light-on-primary': '#281800', 'light-primary-container': '#DF9F29',
        'light-secondary': '#555F70', 'light-secondary-container': '#FFEEDA', 'light-on-secondary-container': '#432C00',
        'light-error': '#BA1A1A', 'light-error-container': '#FFDAD6', 'light-on-error-container': '#93000A',
        'light-background': '#FAF9FC', 'light-surface': '#FAF9FC', 'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F4F3F7', 'light-surface-container': '#EEEDF1', 'light-surface-container-high': '#E9E7EB',
        'light-on-surface': '#1A1C1E', 'light-on-surface-variant': '#43474E', 'light-outline': '#74777F', 'light-outline-variant': '#C4C6CF'
      },
      borderRadius: { sm: '4px', DEFAULT: '6px', md: '8px', lg: '12px', full: '9999px' },
      spacing: { 'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '16px', 'gutter-lg': '24px', 'gutter-xl': '32px', section: '24px', 'page-margin': '32px' },
      fontFamily: {
        display: ['Libre Franklin', 'sans-serif'], headline: ['Libre Franklin', 'sans-serif'],
        title: ['Source Sans 3', 'sans-serif'], body: ['Source Sans 3', 'sans-serif'], label: ['Source Sans 3', 'sans-serif']
      },
      fontSize: {
        'display-lg': ['36px', { lineHeight: '42px', letterSpacing: '-.5px', fontWeight: '700' }],
        'display-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-.25px', fontWeight: '700' }],
        'headline-lg': ['22px', { lineHeight: '28px', letterSpacing: '-.2px', fontWeight: '600' }],
        'headline-md': ['18px', { lineHeight: '24px', letterSpacing: '-.1px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '22px', fontWeight: '600' }],
        'body-md': ['14px', { lineHeight: '20px' }], 'body-sm': ['13px', { lineHeight: '18px' }],
        'label-lg': ['14px', { lineHeight: '20px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', fontWeight: '500' }]
      },
      transitionDuration: { 'state-change': '120ms' }
    }
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')]
};
