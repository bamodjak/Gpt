# City Doctors Admin Dashboard

React-based admin dashboard for the City Doctors platform.

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm

### Installation

From the root of the monorepo:

```bash
pnpm install
pnpm --filter @city-doctors/admin dev
```

### Scripts

- `dev` - Start development server with hot reload (port 3002)
- `build` - Build the production app
- `preview` - Preview the production build
- `lint` - Run ESLint
- `test` - Run test suite with Vitest
- `test:watch` - Run tests in watch mode
- `type-check` - Run TypeScript type checking

### Environment Variables

See `.env.example` in the root directory.

Key variable for admin:
- `ADMIN_PORT` - Port for the admin dashboard (default: 3002)

### Development

The admin dashboard is built with React, TypeScript, and Vite.

### Testing

Tests should be placed alongside source files with `.test.tsx` extension.

```bash
pnpm --filter @city-doctors/admin test
```

### Building for Production

```bash
pnpm --filter @city-doctors/admin build
```
