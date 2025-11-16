// Design Tokens - University Management System
// Institutional & Secure Aesthetic

export const colors = {
  // Primary - Deep Navy (stable, conservative)
  primary: {
    DEFAULT: '#123A5A',
    dark: '#0D2A42',
    light: '#1B4D75',
  },
  
  // Secondary - Muted Brass (academic regalia)
  secondary: {
    DEFAULT: '#B8860B',
    dark: '#9A7109',
    light: '#D4A420',
  },
  
  // Neutral Stack
  neutral: {
    bg: '#F5F6F8',
    panel: '#E0E4EB',
    text: {
      secondary: '#8893A5',
      body: '#1F2937',
    },
    divider: '#E5E7EB',
    icon: '#4A5568',
  },
  
  // Status Colors (moderate saturation)
  status: {
    success: '#2F855A',
    warning: '#B7791F',
    danger: '#C53030',
    info: '#2B6CB0',
  },
  
  // Gradients
  gradients: {
    hero: 'linear-gradient(135deg, #102A43 0%, #1C3F60 100%)',
  },
};

export const typography = {
  fonts: {
    serif: '"Merriweather", "Libre Baskerville", Georgia, serif',
    sans: '"Inter", "Source Sans Pro", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  
  sizes: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
  },
  
  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const spacing = {
  px: '1px',
  0: '0',
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px
  5: '1.25rem',  // 20px
  6: '1.5rem',   // 24px
  8: '2rem',     // 32px
  10: '2.5rem',  // 40px
  12: '3rem',    // 48px
  16: '4rem',    // 64px
  20: '5rem',    // 80px
};

export const borderRadius = {
  none: '0',
  sm: '2px',
  DEFAULT: '4px',  // Squared corners with minimal radius
  md: '6px',
  lg: '8px',
  full: '9999px',
};

export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  normal: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  none: 'none',
};

export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};
