/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // AJASIPO Creative Technology Studio Design System
        ajasipo: {
          cream: '#FAF9F6',
          paper: '#F3F1EC',
          surface: '#FFFFFF',
          ink: '#121316',
          stone: '#5C5F66',
          muted: '#7B7E85',
          line: '#E4E2DC',
          'line-strong': '#CFCBC1',
          cobalt: '#1F4BFF',
          'cobalt-dark': '#1538CC',
          'cobalt-soft': '#EEF2FF',
        },
        // KARYO Architectural Neutral System (v1.0)
        karyo: {
          obsidian: '#0F172A',
          'obsidian-hover': '#1E293B',
          accent: '#2553EB',
          'accent-hover': '#1D4ED8',
          'accent-tint': '#EFF4FF',
          'accent-text': '#1E40AF',
          rail: '#F8F9FB',
          canvas: '#F7F8FA',
          surface: '#FFFFFF',
          'surface-muted': '#F3F4F6',
          border: '#E5E7EB',
          'border-strong': '#D1D5DB',
          ink: '#111827',
          'ink-secondary': '#4B5563',
          'ink-muted': '#64748B', // >= 4.7:1 WCAG AA on #FFFFFF & #F7F8FA
        },
        // WCAG AA Verified Semantic Tokens
        status: {
          success: '#059669',
          'success-tint': '#ECFDF5',
          'success-text': '#065F46',
          'success-border': '#A7F3D0',
          warning: '#D97706',
          'warning-tint': '#FFFBEB',
          'warning-text': '#92400E',
          'warning-border': '#FDE68A',
          danger: '#DC2626',
          'danger-tint': '#FEF2F2',
          'danger-text': '#991B1B',
          'danger-border': '#FECACA',
          info: '#2553EB',
          'info-tint': '#EFF4FF',
          'info-text': '#1E40AF',
          'info-border': '#BFDBFE',
        },
        // 4-Pillar Financial Separation Tokens
        finance: {
          budget: '#CBD5E1',
          committed: '#3B82F6',
          verified: '#0F172A',
          paid: '#059669',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Noto Sans Bengali"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        assamese: ['"Noto Sans Bengali"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        popover: '0 4px 16px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.05)',
        modal: '0 20px 50px rgba(15, 23, 42, 0.16), 0 4px 12px rgba(15, 23, 42, 0.06)',
        drawer: '-8px 0 32px rgba(15, 23, 42, 0.1)',
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        md: '10px',
        lg: '12px',
        xl: '16px',
      },
    },
  },
  plugins: [],
};
