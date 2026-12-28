import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';
import aspectRatio from '@tailwindcss/aspect-ratio';
import colors from 'tailwindcss/colors';

const steelPalette = {
    50: '#F4F6F8',
    100: '#EEF2F6',
    200: '#CBD5E1',
    300: '#A8B6C7',
    400: '#8293A8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#16212C',
    900: '#1B365D',
    950: '#142846',
};

const brandPalette = {
    50: '#EEF2F6',
    100: '#E1E8F0',
    200: '#CBD5E1',
    300: '#A8B6C7',
    400: '#8293A8',
    500: '#1B365D',
    600: '#1B365D',
    700: '#142846',
    800: '#10213A',
    900: '#0C1A2E',
    950: '#081221',
};

const accentPalette = {
    50: '#FFF1E8',
    100: '#FFE2D0',
    200: '#FFC5A1',
    300: '#FFA36F',
    400: '#F57C32',
    500: '#E85D04',
    600: '#E85D04',
    700: '#C94F03',
    800: '#A83F00',
    900: '#873300',
    950: '#5C2200',
};

const successPalette = {
    50: '#ECFDF3',
    100: '#D1FAE0',
    200: '#A7F3C1',
    300: '#6EE79A',
    400: '#35CC6D',
    500: '#16A34A',
    600: '#16A34A',
    700: '#12813C',
    800: '#116532',
    900: '#0E512A',
    950: '#07301A',
};

const warningPalette = {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#D97706',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
    950: '#451A03',
};

const dangerPalette = {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#DC2626',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
    950: '#450A0A',
};

const themeColors = {
    ...colors,
    gray: steelPalette,
    slate: steelPalette,
    zinc: steelPalette,
    neutral: steelPalette,
    stone: steelPalette,
    blue: brandPalette,
    indigo: brandPalette,
    sky: brandPalette,
    cyan: brandPalette,
    teal: brandPalette,
    violet: brandPalette,
    purple: brandPalette,
    fuchsia: accentPalette,
    pink: accentPalette,
    rose: dangerPalette,
    orange: accentPalette,
    amber: warningPalette,
    yellow: warningPalette,
    lime: successPalette,
    green: successPalette,
    emerald: successPalette,
};

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{vue,js,ts,jsx,tsx}',
    ],
    darkMode: 'class',
    theme: {
        colors: themeColors,
        extend: {
            colors: {
                app: 'var(--bg-app)',
                surface: 'var(--bg-surface)',
                subtle: 'var(--bg-subtle)',
                brand: {
                    primary: 'var(--brand-primary)',
                    'primary-hover': 'var(--brand-primary-hover)',
                    accent: 'var(--brand-accent)',
                    'accent-hover': 'var(--brand-accent-hover)',
                },
                status: {
                    success: 'var(--status-success)',
                    warning: 'var(--status-warning)',
                    danger: 'var(--status-danger)',
                },
                ink: {
                    primary: 'var(--text-primary)',
                    secondary: 'var(--text-secondary)',
                    muted: 'var(--text-muted)',
                },
                border: {
                    subtle: 'var(--border-subtle)',
                },
            },
        },
    },
    plugins: [forms, typography, aspectRatio],
};
