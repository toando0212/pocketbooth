<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# PocketBooth - Mobile App

A pocket-sized photo booth app with AI captions and print mode, built with React Native and Expo.

## Features

✨ Snap cool photos  
🤖 AI-powered captions with Gemini API  
🖨️ Print mode layout options  
📱 Cross-platform (iOS & Android)  
🎨 Beautiful, playful UI with custom fonts  

## Tech Stack

- **Framework:** React Native with Expo
- **Language:** TypeScript
- **Package Manager:** Yarn
- **Build Tool:** Expo CLI
- **AI:** Google Gemini API
- **Camera:** expo-camera
- **Media:** expo-media-library, react-native-view-shot
- **Fonts:** @expo-google-fonts (Space Grotesk, Inter)

## Prerequisites

- **Node.js** 18.0.0 or higher
- **Yarn** 1.22.0 or higher (or npm as fallback)
- **Expo CLI** (installed via yarn)
- iOS Simulator or Android Emulator (for testing)
- Physical device (for live testing)

## Installation

### 1. Install Yarn (if not already installed)

```bash
# Using npm (comes with Node.js)
npm install -g yarn

# Verify installation
yarn --version
```

### 2. Clone and Install Dependencies

```bash
# Navigate to project directory
cd pocketbooth

# Install dependencies with Yarn
yarn install

# Or if you prefer npm
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```
VITE_GEMINI_API_KEY=your_api_key_here
```

Get your Gemini API key from [Google AI Studio](https://ai.google.dev/tutorials/setup).

## Running the App

### Development Mode

```bash
# Start Expo dev server
yarn dev

# Or with npm
npm run dev
```

The CLI will show a menu:
- Press `i` to open iOS Simulator
- Press `a` to open Android Emulator
- Press `w` to open web preview
- Press `j` to open debugger
- Scan QR code with **Expo Go** app on your phone for live testing

### Platform-Specific Commands

```bash
# iOS Simulator
yarn ios

# Android Emulator
yarn android

# Web Preview (limited support for React Native features)
yarn dev:web
```

### Build for Production

```bash
# Build for both platforms
yarn build

# Or preview the build locally
yarn preview
```

## Project Structure

```
pocketbooth/
├── App.tsx                 # Main app component with navigation
├── index.js               # Expo entry point
├── app.json              # Expo configuration
├── babel.config.js       # Babel configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Dependencies and scripts
├── .env.local            # Environment variables (API keys)
├── components/
│   ├── Button.tsx        # Reusable button component
│   ├── CameraCapture.tsx # Camera capture logic
│   └── PhotoEditor.tsx   # Photo editing UI
├── services/
│   └── geminiService.ts  # Google Gemini API integration
├── utils/
│   └── canvasUtils.ts    # Image processing utilities
├── types.ts              # TypeScript type definitions
├── constants.ts          # App constants (colors, layouts, etc)
└── assets/               # Images, icons, splash screens
```

## Key Components

### App.tsx
Main application component handling app state and navigation between screens:
- Landing page with intro
- Layout selection
- Camera capture
- Photo editor
- Results & sharing

### components/Button.tsx
Reusable button component with variants (solid, outline).

### components/CameraCapture.tsx
Handles camera access, photo capture, and photo sequence logic.

### components/PhotoEditor.tsx
Provides photo editing UI and final image composition for different layouts.

### services/geminiService.ts
Integrates with Google Gemini API for AI-powered photo captions.

## Building for Specific Platforms

### iOS
```bash
# Build for iOS
yarn ios

# Or build with EAS (Expo Application Services)
eas build --platform ios
```

**Requirements:**
- Xcode installed
- Apple Developer account (for TestFlight/App Store)
- iOS 13.0 or higher

### Android
```bash
# Build for Android
yarn android

# Or build with EAS (Expo Application Services)
eas build --platform android
```

**Requirements:**
- Android SDK
- Android Studio (optional but recommended)
- Android 8.0 (API 26) or higher

## Troubleshooting

### Port Already in Use
If port 8081 is busy:
```bash
# Specify a different port
expo start --port 8082
```

### Clear Cache
```bash
# Clear yarn cache
yarn cache clean

# Rebuild dependencies
rm -rf node_modules yarn.lock
yarn install
```

### Dependencies Issues
If you encounter issues with native modules:
```bash
# Rebuild native modules
yarn install --force
```

### Permissions
Make sure your device has granted:
- **Camera** permission (for photo capture)
- **Media Library** permission (for saving photos)

## Development Notes

### Component Migration from Web
This project originally started as a web app and has been migrated to React Native/Expo. All components use React Native APIs instead of DOM elements.

### Adding New Components
When adding new components:
1. Use React Native components (View, Text, Image, etc.)
2. Use StyleSheet for styling (similar to CSS)
3. Import from `react-native` not `react-dom`
4. Test on both iOS and Android simulators

### Testing Locally
1. Install Expo Go on your device
2. Run `yarn dev`
3. Scan the QR code shown in the terminal
4. App opens in Expo Go with live reload

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GEMINI_API_KEY` | Google Gemini API key | Yes |

## Scripts Reference

| Script | Purpose |
|--------|---------|
| `yarn dev` | Start Expo dev server |
| `yarn ios` | Run iOS Simulator |
| `yarn android` | Run Android Emulator |
| `yarn dev:web` | Run web preview |
| `yarn build` | Build for production |
| `yarn preview` | Preview production build |
| `yarn start` | Start Expo server (same as dev) |

## Performance Tips

1. **Use `expo-optimization`** for better performance on older devices
2. **Lazy load heavy components** using React.lazy
3. **Optimize images** before storing in assets folder
4. **Profile your app** with React DevTools and Flipper

## Contributing

To contribute:
1. Create a feature branch
2. Make your changes
3. Test on iOS and Android
4. Submit a pull request

## License

[Your License Here]

## Support

For issues or questions:
- Check Expo documentation: https://docs.expo.dev/
- React Native docs: https://reactnative.dev/
- Google Gemini API: https://ai.google.dev/

---

**Built with ❤️ using React Native & Expo**
