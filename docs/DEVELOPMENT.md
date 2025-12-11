# Development Guide

## Quick Start

### Prerequisites

- Node.js 18.x or higher
- pnpm 8.x or higher
- Docker and Docker Compose (for local infrastructure)
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd city-doctors-monorepo
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Start infrastructure:
   ```bash
   pnpm docker:up
   ```

5. Run development servers:
   ```bash
   pnpm dev
   ```

## Available Scripts

### Root Level

- `pnpm dev` - Start all apps in development mode
- `pnpm build` - Build all apps for production
- `pnpm lint` - Run ESLint across all packages
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting
- `pnpm test` - Run all tests
- `pnpm test:watch` - Run tests in watch mode
- `pnpm type-check` - TypeScript type checking
- `pnpm clean` - Clean all build artifacts
- `pnpm docker:up` - Start Docker infrastructure
- `pnpm docker:down` - Stop Docker infrastructure
- `pnpm docker:logs` - View Docker logs

### App-Specific Scripts

Run scripts for specific apps with:
```bash
pnpm --filter @city-doctors/backend dev
pnpm --filter @city-doctors/mobile dev
pnpm --filter @city-doctors/admin dev
```

## Coding Standards

### TypeScript Configuration

- Strict mode enabled
- Explicit return types for functions
- No implicit `any` types
- Path aliases configured for cleaner imports

### Naming Conventions

- **Files**: kebab-case (e.g., `user-service.ts`)
- **Classes**: PascalCase (e.g., `UserService`)
- **Functions**: camelCase (e.g., `getUserData()`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`)
- **Interfaces**: PascalCase with `I` prefix (e.g., `IUserService`)

### Code Style

Rules are enforced via ESLint and Prettier:
- 2-space indentation
- Single quotes for strings
- Trailing commas for multi-line objects/arrays
- Line length: 100 characters
- Semicolons required

### Testing Guidelines

- Write tests alongside source code
- Use `.test.ts` or `.test.tsx` extension
- Aim for >80% code coverage
- Mock external dependencies
- Use descriptive test names

```typescript
describe('UserService', () => {
  it('should retrieve user by id', () => {
    // Test implementation
  });
});
```

## Working with Apps

### Backend Development

The backend API uses Express.js with TypeScript.

1. Start the backend:
   ```bash
   pnpm --filter @city-doctors/backend dev
   ```

2. Access API at `http://localhost:3000`
3. Health check: `GET http://localhost:3000/api/health`

### Admin Dashboard Development

The admin panel uses React with Vite.

1. Start the admin app:
   ```bash
   pnpm --filter @city-doctors/admin dev
   ```

2. Access dashboard at `http://localhost:3002`

### Mobile Development

React Native mobile application.

1. Start development:
   ```bash
   pnpm --filter @city-doctors/mobile dev
   ```

2. Follow React Native setup guide for running on devices/emulators

## Database Migrations

Coming soon. The project uses PostgreSQL for data persistence.

## Environment Variables

See `.env.example` for all available environment variables.

Common development values:
- `NODE_ENV=development`
- `BACKEND_PORT=3000`
- `ADMIN_PORT=3002`
- `DB_HOST=localhost`
- `REDIS_HOST=localhost`

## Git Workflow

### Commit Message Format

Follow Conventional Commits:

```
<type>(<scope>): <subject>

<body>

<footer>
```

Examples:
- `feat(backend): add user authentication`
- `fix(admin): resolve dashboard styling issue`
- `docs: update README`
- `refactor(mobile): improve navigation structure`

Commit types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `ci`, `revert`

### Pre-commit Hooks

Husky automatically runs:
1. Code formatting with Prettier
2. ESLint for code quality
3. commitlint for commit message validation

### Creating Pull Requests

1. Create a feature branch: `git checkout -b feat/feature-name`
2. Make your changes
3. Commit with conventional messages
4. Push to remote: `git push origin feat/feature-name`
5. Create PR with detailed description

## Troubleshooting

### Port Already in Use

If ports 3000, 3002, or 5432 are in use:

1. Change environment variables to use different ports
2. Or kill the process using the port:
   ```bash
   # macOS/Linux
   lsof -i :3000
   kill -9 <PID>
   
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   ```

### Docker Issues

If containers fail to start:

1. Check logs: `pnpm docker:logs`
2. Ensure Docker is running
3. Clear volumes: `docker-compose down -v`
4. Restart: `pnpm docker:up`

### Node Modules Issues

If you have dependency issues:

```bash
# Remove all node_modules
pnpm clean

# Reinstall
pnpm install
```

### TypeScript Errors

```bash
# Run type checking
pnpm type-check

# Fix type errors in specific app
pnpm --filter @city-doctors/backend type-check
```

## Performance Optimization

- Turbo caches build artifacts automatically
- Run `pnpm build` to use cache
- Use `--parallel` flag for concurrent operations
- Monitor bundle size with `pnpm analyze`

## Useful Resources

- [pnpm Documentation](https://pnpm.io/)
- [Turbo Documentation](https://turbo.build/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Docker Documentation](https://docs.docker.com/)
