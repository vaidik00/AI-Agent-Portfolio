import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#09090B',
          secondary: '#111114',
          card: '#18181B',
          elevated: '#202024',
        },
        accent: {
          purple: '#8B5CF6',
          indigo: '#6366F1',
        },
        border: {
          subtle: '#27272A',
          strong: '#3F3F46',
        },
        text: {
          primary: '#FAFAFA',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
        semantic: {
          success: '#22C55E',
          warning: '#F59E0B',
          error: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 0 0 1px rgba(255,255,255,0.03), 0 16px 40px rgba(0,0,0,0.45)',
        glow: '0 0 28px -6px rgba(139, 92, 246, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
