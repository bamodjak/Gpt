# City Doctors Backend

The main API service for the City Doctors platform.

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm

### Installation

From the root of the monorepo:

```bash
pnpm install
pnpm --filter @city-doctors/backend dev
```

### Scripts

- `dev` - Start development server with hot reload
- `build` - Build the TypeScript code
- `start` - Run production build
- `lint` - Run ESLint
- `test` - Run test suite
- `test:watch` - Run tests in watch mode
- `type-check` - Run TypeScript type checking

### Environment Variables

See `.env.example` in the root directory for all available environment variables.

Key variables for backend:
- `BACKEND_PORT` - Port for the backend server (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `DB_*` - Database configuration
- `REDIS_*` - Redis configuration

### API Endpoints

- `GET /api/health` - Health check endpoint
- `GET /api/version` - API version information

### Development

The backend uses Express.js with TypeScript. Add new routes in `src/` directory.

### Testing

Tests should be placed alongside source files with `.test.ts` extension.

```bash
pnpm --filter @city-doctors/backend test
```
