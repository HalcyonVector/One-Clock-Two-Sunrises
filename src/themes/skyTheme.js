import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';
// Astryx controls in the colours of the page: dark ink by day, sunlight by night.
export const skyTheme = defineTheme({
  name: 'sky',
  extends: neutralTheme,
  tokens: {
    '--color-accent': ['#2b1020', '#f7b22e'],
    '--color-on-accent': ['#fbeed2', '#2b1020'],
    '--color-text-primary': ['#2b1020', '#fbeed2'],
    '--color-text-secondary': ['#5a3040', '#d5c3d3'],
    '--color-background-surface': ['#fdf3df', '#301d4a'],
    '--color-background-popover': ['#fdf3df', '#301d4a'],
    '--color-border-control': ['#5a3040', '#9c86a6'],
    '--color-track': ['#2b102040', '#fbeed240'],
    '--font-family-body': "'Mukta', 'Segoe UI', sans-serif",
    '--font-family-heading': "'Rozha One', Georgia, serif",
  },
});
