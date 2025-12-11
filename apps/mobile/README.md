# City Doctors Mobile

React Native mobile application for the City Doctors platform.

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm
- React Native development environment set up

### Installation

From the root of the monorepo:

```bash
pnpm install
pnpm --filter @city-doctors/mobile dev
```

### Scripts

- `dev` - Start development server
- `build` - Build the mobile app
- `lint` - Run ESLint
- `test` - Run test suite
- `test:watch` - Run tests in watch mode
- `type-check` - Run TypeScript type checking

### Development

The mobile app is built with React Native and TypeScript.

### Testing

Tests should be placed alongside source files with `.test.tsx` extension.

```bash
pnpm --filter @city-doctors/mobile test
```

### Build for Android

```bash
# Requires Android SDK and development environment
react-native run-android
```

### Build for iOS

```bash
# Requires Xcode
react-native run-ios
```
