//
// Theme configuration for the Ocean Professional style.
// Provides color tokens and helpers for consistent styling across components.
//

// PUBLIC_INTERFACE
export const theme = {
  name: 'Ocean Professional',
  colors: {
    primary: '#2563EB', // Blue
    primaryHover: '#1D4ED8',
    primaryLight: 'rgba(37, 99, 235, 0.12)',
    secondary: '#F59E0B', // Amber
    secondaryHover: '#D97706',
    secondaryLight: 'rgba(245, 158, 11, 0.12)',
    success: '#10B981',
    error: '#EF4444',
    text: '#111827',
    textMuted: '#6B7280',
    background: '#f9fafb',
    surface: '#ffffff',
    border: '#E5E7EB',
    shadow: 'rgba(2, 6, 23, 0.06)',
    gradientFrom: 'rgba(59, 130, 246, 0.10)',
    gradientTo: 'rgba(249, 250, 251, 1.0)',
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    round: '9999px',
  },
  shadow: {
    sm: '0 1px 2px rgba(2, 6, 23, 0.04)',
    md: '0 4px 10px rgba(2, 6, 23, 0.06)',
    lg: '0 10px 25px rgba(2, 6, 23, 0.08)',
  },
  transition: {
    base: 'all 200ms ease',
    slow: 'all 300ms ease',
  },
};

// PUBLIC_INTERFACE
export function cls(...tokens) {
  /** Utility to merge class-like strings conditionally. */
  return tokens.filter(Boolean).join(' ');
}
