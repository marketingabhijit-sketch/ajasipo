/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // AJASIPO Business Technology & Innovation Studio — v2 Design System
        ajasipo: {
          cream: '#F6F4EF',         // Warm Limestone canvas
          paper: '#ECE9E1',         // Secondary subtle band surface
          surface: '#FFFFFF',       // Crisp elevated card surface
          ink: '#111214',           // Obsidian primary ink & dark bands
          'ink-soft': '#1B1D20',    // Dark card surface inside obsidian bands
          stone: '#4E5056',         // Secondary readable body copy (WCAG AA+)
          muted: '#6E7077',         // Eyebrows, indices, metadata
          line: '#DDD9D0',          // Hairline architectural divider
          'line-strong': '#C5C0B5', // Emphasized divider / input rule
          // Primary signature brand accent — Deep Mineral Teal
          teal: '#0E5A58',
          'teal-dark': '#094342',
          'teal-light': '#167A77',
          'teal-soft': '#E6F1F0',
          'teal-border': '#B8D6D4',
          // Semantic & editorial signals
          terracotta: '#C85A32',    // Bottleneck / friction signal (restrained)
          'terracotta-soft': '#FBF0EC',
          emerald: '#157A57',       // Connected / verified / submitted state
          'emerald-soft': '#EAF6F1',
          // Back-compat alias pointing legacy `cobalt` classes cleanly to Mineral Teal
          // (product-level KARYO accents remain untouched under `karyo.accent`!)
          cobalt: '#0E5A58',
          'cobalt-dark': '#094342',
          'cobalt-soft': '#E6F1F0',
        },
        // KARYO Architectural Neutral System (v1.0 — preserved untouched)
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
          'ink-muted': '#64748B',
        },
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
        finance: {
          budget: '#CBD5E1',
          committed: '#3B82F6',
          verified: '#0F172A',
          paid: '#059669',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Noto Sans Assamese"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Noto Sans Assamese"', '"Noto Sans Bengali"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        assamese: ['"Noto Sans Assamese"', '"Noto Sans Bengali"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        popover: '0 4px 16px rgba(17, 18, 20, 0.08), 0 1px 3px rgba(17, 18, 20, 0.05)',
        modal: '0 20px 50px rgba(17, 18, 20, 0.16), 0 4px 12px rgba(17, 18, 20, 0.06)',
        drawer: '-8px 0 32px rgba(17, 18, 20, 0.1)',
        editorial: '0 18px 46px rgba(17, 18, 20, 0.07), 0 2px 8px rgba(17, 18, 20, 0.03)',
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        md: '10px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
      },
    },
  },
  plugins: [],
};
