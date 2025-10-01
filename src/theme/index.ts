import { createTheme } from '@shopify/restyle';

const palette = {
  // Grayscale palette
  cloud: '#EDEFF7',
  smoke: '#D3D6E0',
  steel: '#BCBFCC',
  space: '#9DA2B3',
  graphite: '#6E7180',
  arsenic: '#40424D',
  phantom: '#1E1E24',
  black: '#000000',
  white: '#FFFFFF',

  // Functional colors (minimal set)
  error: '#EF4444',
};

const theme = createTheme({
  colors: {
    // Main palette
    ...palette,

    // Semantic color roles
    background: palette.cloud,
    surface: palette.white,
    border: palette.steel,
    text: palette.phantom,
    textMuted: palette.space,
    textInverse: palette.white,

    // Component colors
    buttonPrimaryBackground: palette.phantom,
    buttonPrimaryText: palette.white,
    buttonSecondaryBackground: palette.cloud,
    buttonSecondaryText: palette.phantom,

    inputBackground: palette.white,
    inputBorder: palette.smoke,
    inputText: palette.phantom,
    inputPlaceholder: palette.space,

    cardBackground: palette.white,
    cardBorder: palette.smoke,
  },

  spacing: {
    none: 0,   // Resets
    xs: 4,     // Micro gaps (icons, chips)
    s: 8,      // Tight padding (buttons inside cards)
    m: 16,     // ⭐ Default spacing - use everywhere
    '20': 20,  // Button/input horizontal padding
    l: 24,     // Separating stacked elements (inputs, list items)
    xl: 32,    // Screen padding and big blocks
  },

  borderRadii: {
    none: 0,    // No rounding
    s: 4,       // Subtle (tags, badges)
    m: 8,       // Default (cards, containers)
    l: 12,      // Large (buttons, inputs)
    xl: 16,     // Extra large (hero cards)
    full: 9999, // Circular (avatars, pills)
  },

  textVariants: {
    defaults: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 20,
      color: 'text',
    },
    xs: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 15,
      color: 'text',
    },
    s: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 18,
      color: 'text',
    },
    m: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 20,
      color: 'text',
    },
    l: {
      fontSize: 18,
      fontWeight: '400',
      lineHeight: 23,
      color: 'text',
    },
    xl: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 25,
      color: 'text',
    },
    '2xl': {
      fontSize: 24,
      fontWeight: '700',
      lineHeight: 30,
      color: 'text',
    },
    '3xl': {
      fontSize: 30,
      fontWeight: '700',
      lineHeight: 38,
      color: 'text',
    },
    caption: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 15,
      color: 'textMuted',
    },
    label: {
      fontSize: 14,
      fontWeight: '500',
      lineHeight: 18,
      color: 'text',
    },
  },

  buttonVariants: {
    primary: {
      backgroundColor: 'buttonPrimaryBackground',
      paddingVertical: '20',    // 20px → height = 56px with 16px font
      paddingHorizontal: '20',  // 20px
      borderRadius: 'l',        // 12px
      minHeight: 56,
    },
    secondary: {
      backgroundColor: 'buttonSecondaryBackground',
      paddingVertical: '20',
      paddingHorizontal: '20',
      borderRadius: 'l',
      minHeight: 56,
      borderWidth: 1,
      borderColor: 'steel',
    },
  },

  cardVariants: {
    elevated: {
      backgroundColor: 'cardBackground',
      borderRadius: 'l',
      padding: 'm',
      shadowColor: 'black',
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 8,
      elevation: 3,
    },
    outlined: {
      backgroundColor: 'cardBackground',
      borderRadius: 'l',
      padding: 'm',
      borderWidth: 1,
      borderColor: 'cardBorder',
    },
  },
});

export type Theme = typeof theme;
export default theme;
