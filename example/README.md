# Alferdo Example App

This example app demonstrates all components and features of the `@kommix/alferdo` UI kit.

## Running the Example

### Prerequisites

- Node.js 18+ installed
- [Expo Go app](https://expo.dev/go) on your phone (optional)

### Setup

1. **Build the library (from project root):**
   ```bash
   cd ..
   npm install --legacy-peer-deps
   npm run build
   ```

2. **Install and run the example app:**
   ```bash
   cd example
   npm install
   npm start
   ```

3. **Run on your device:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan the QR code with Expo Go app on your phone

### Troubleshooting

**"Too many open files" error:**
- The Metro config is already set up to watch only necessary files
- If you still see this, try: `watchman watch-del-all && npm start`

**TypeScript version warning:**
- This is expected and safe to ignore

## What's Included

The example app showcases:

- **Typography** - All text variants (xs, s, m, l, xl, 2xl, 3xl, caption, label)
- **Color Palette** - Complete grayscale from Cloud to Black
- **Buttons** - Primary, secondary, loading, disabled, and full-width variants
- **Inputs** - Basic, password, error states, and disabled inputs
- **Cards** - Elevated and outlined variants with nested content
- **Spacing Scale** - Visual representation of the 8-point grid system
- **Border Radius** - All available radius sizes
- **Complete Form** - Real-world form example with validation

## Customizing

You can modify the theme by editing:
```
../src/theme/index.ts
```

Changes will hot-reload in the example app.
