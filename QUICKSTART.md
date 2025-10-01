# Alferdo Quick Start Guide

## 🚀 Getting Started

### 1. Build the Library

```bash
# Install dependencies
npm install --legacy-peer-deps

# Build the library
npm run build
```

### 2. Run the Example App

```bash
# Navigate to example
cd example

# Install dependencies
npm install --legacy-peer-deps

# Start Expo
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

## 📱 Example App Features

The example app (`/example/App.tsx`) demonstrates:

### ✨ Typography
- Text variants: `xs`, `s`, `m`, `l`, `xl`, `2xl`, `3xl`
- Semantic variants: `caption`, `label`, `defaults`

### 🎨 Colors
- **Grayscale**: Cloud → Smoke → Steel → Space → Graphite → Arsenic → Phantom → Black
- **Semantic**: background, surface, border, text, textMuted, textInverse
- **Status**: success, warning, error

### 🔘 Button States
- Primary & Secondary variants
- Loading state
- Disabled state
- Full width option

### 📝 Input States
- Default input
- Password input (secureTextEntry)
- Error state with validation message
- Disabled input

### 🎴 Cards
- Elevated variant (with shadow)
- Outlined variant (with border)
- Nested content examples

### 📏 Design Tokens
- **Spacing**: 8-point grid (none, xs, s, m, l, xl, 2xl, 3xl, 4xl)
- **Border Radius**: none, s, m, l, xl, full

## 🛠 Using in Your Own App

```tsx
import { ThemeProvider, theme, Box, Text, Button, Input } from '@kommix/alferdo';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Box padding="m" backgroundColor="background">
        <Text variant="2xl" marginBottom="m">
          Hello Alferdo!
        </Text>
        <Input placeholder="Email" marginBottom="s" />
        <Button label="Sign in" variant="primary" />
      </Box>
    </ThemeProvider>
  );
}
```

## 🎨 Customizing the Theme

Edit `/src/theme/index.ts` to customize:
- Colors
- Spacing scale
- Border radii
- Typography variants
- Component variants

Changes will hot-reload in the example app during development.

## 📦 Available Components

- `<Box>` - Layout primitive with Restyle props
- `<Text>` - Text primitive with variant support
- `<Button>` - Button with primary/secondary variants
- `<Input>` - Text input with error states
- `<Card>` - Container with elevated/outlined variants

## 💡 Tips

1. **Use semantic tokens**: Prefer `color="text"` over `color="graphite"`
2. **Consistent spacing**: Use the spacing scale (`m`, `l`, etc.) instead of hardcoded values
3. **Leverage variants**: Define component variants in the theme for consistency
4. **Type safety**: The theme is fully typed - let TypeScript guide you

## 🐛 Troubleshooting

### Build errors
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install --legacy-peer-deps
npm run build
```

### Example app not loading
```bash
# Reset example app
cd example
rm -rf node_modules .expo
npm install --legacy-peer-deps
npm start
```

## 📚 Resources

- [Restyle Documentation](https://shopify.github.io/restyle/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
