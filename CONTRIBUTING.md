# Contributing to City Doctors Platform

Thank you for interest in contributing! This guide will help you get started.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Code Standards](#code-standards)
5. [Commit Guidelines](#commit-guidelines)
6. [Testing](#testing)
7. [Pull Request Process](#pull-request-process)
8. [Support](#support)

## Code of Conduct

Be respectful, professional, and constructive in all interactions.

## Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/your-username/city-doctors-monorepo.git
cd city-doctors-monorepo

# Add upstream
git remote add upstream https://github.com/original-repo/city-doctors-monorepo.git
```

### 2. Install & Setup

```bash
# Install dependencies
pnpm install

# Setup environment
cp .env.example .env.local

# Start infrastructure
pnpm docker:up
```

### 3. Create Feature Branch

```bash
# Update main branch
git checkout main
git pull upstream main

# Create feature branch
git checkout -b feat/your-feature-name
```

## Development Workflow

### Work on Your Feature

```bash
# Start development server
pnpm dev

# Or for specific app
pnpm --filter @city-doctors/backend dev
```

### Before Committing

```bash
# Format code
pnpm format

# Run linting
pnpm lint

# Type checking
pnpm type-check

# Run tests
pnpm test
```

### Commit Changes

```bash
# Stage changes
git add .

# Commit (follows Conventional Commits)
git commit -m "feat(backend): add user authentication"

# Push to your fork
git push origin feat/your-feature-name
```

## Code Standards

### TypeScript

- **Strict Mode**: All files use strict TypeScript
- **No `any` Types**: Use proper types or generics
- **Return Types**: Explicitly specify function return types

```typescript
// ✓ Good
function getUserById(id: string): User | null {
  // implementation
}

// ✗ Bad
function getUserById(id) {
  // implementation
}
```

### Naming Conventions

| Type | Style | Example |
|------|-------|---------|
| Files | kebab-case | `user-service.ts` |
| Classes | PascalCase | `UserService` |
| Functions | camelCase | `getUserData()` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRIES` |
| Interfaces | PascalCase | `IUserService` |

### Formatting

Prettier automatically formats on commit:
- 2-space indentation
- Single quotes for strings
- Trailing commas in objects/arrays
- 100-character line limit
- Semicolons required
- LF line endings

### Imports

```typescript
// Order: external → internal → local
import express from 'express';
import cors from 'cors';

import { DatabaseService } from '@backend/services';
import { config } from '@backend/config';

import { helper } from './helpers';
```

## Commit Guidelines

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style (formatting, missing semicolons, etc.)
- **refactor**: Code refactoring without feature/fix
- **perf**: Performance improvement
- **test**: Adding or updating tests
- **chore**: Maintenance tasks
- **ci**: CI configuration changes
- **revert**: Reverting a previous commit

### Scope (Optional)

Indicate which app/package is affected:
- `backend`
- `admin`
- `mobile`
- `docs`
- `infra` (infrastructure/docker)

### Subject

- Use imperative mood ("add" not "added")
- Don't capitalize first letter
- No period at end
- Max 50 characters

### Body

- Explain what and why, not how
- Wrap at 72 characters
- Separate from subject with blank line

### Footer

Reference issues:
```
Fixes #123
Resolves #456
```

### Examples

```
feat(backend): add jwt authentication

Implement JWT-based authentication for API endpoints.
Include token generation, validation, and refresh logic.
Add middleware for protected routes.

Fixes #42

feat(admin): improve dashboard responsiveness

Mobile first approach for dashboard layout.
Update grid system to use CSS Grid.
Add media queries for tablet and mobile views.

---

fix(backend): handle database connection timeout

Add retry logic for database connections with exponential backoff.
Set connection timeout to 30 seconds.

Fixes #89

docs: update installation instructions for Windows users
```

## Testing

### Writing Tests

Tests should be placed alongside source files with matching names:

```
src/
├── services/
│   ├── user.service.ts
│   └── user.service.test.ts
├── controllers/
│   ├── user.controller.ts
│   └── user.controller.test.ts
```

### Test Guidelines

- Use descriptive test names
- Test behavior, not implementation
- Mock external dependencies
- Aim for >80% code coverage
- Test error cases

```typescript
describe('UserService', () => {
  describe('getUserById', () => {
    it('should return user when user exists', async () => {
      // Arrange
      const userId = 'user-123';
      const expectedUser = { id: userId, name: 'John' };

      // Act
      const result = await userService.getUserById(userId);

      // Assert
      expect(result).toEqual(expectedUser);
    });

    it('should throw error when user not found', async () => {
      // Arrange
      const userId = 'non-existent';

      // Act & Assert
      await expect(
        userService.getUserById(userId)
      ).rejects.toThrow('User not found');
    });
  });
});
```

### Running Tests

```bash
# All tests
pnpm test

# Specific app
pnpm --filter @city-doctors/backend test

# Watch mode
pnpm test:watch

# Coverage
pnpm test -- --coverage
```

## Pull Request Process

### 1. Create PR

Push your branch and create PR on GitHub with:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation
- [ ] Breaking change

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] Builds successfully
- [ ] Tests pass
- [ ] No console errors/warnings

## Related Issues
Fixes #123
```

### 2. Review Process

- All PRs require at least 1 approval
- CI/CD must pass
- All conversations must be resolved
- Code must be rebased on main

### 3. Merge

Once approved:

```bash
# Update local branch
git fetch upstream
git rebase upstream/main

# Merge strategy: Squash for single commits
# Rebase for multiple logical commits
```

## Common Tasks

### Update Dependencies

```bash
# Add new package
pnpm add package-name --filter @city-doctors/backend

# Update all
pnpm update --recursive

# Check for outdated
pnpm outdated --recursive
```

### Run Linter

```bash
# All
pnpm lint

# Specific app
pnpm --filter @city-doctors/admin lint

# Fix issues
pnpm lint -- --fix
```

### Type Check

```bash
# All
pnpm type-check

# Specific
pnpm --filter @city-doctors/backend type-check
```

### Build

```bash
# All
pnpm build

# Specific
pnpm --filter @city-doctors/backend build
```

## Documentation

### Update README Files

- Update relevant `README.md` files when adding features
- Include setup instructions if new dependencies
- Document new environment variables in `.env.example`

### Update Architecture

If making significant architectural changes:
1. Update `docs/ARCHITECTURE.md`
2. Update relevant README files
3. Add comments in complex code

## Troubleshooting

### Pre-commit Hook Failures

If commits fail due to linting:

```bash
# Let prettier fix formatting
pnpm format

# Fix ESLint errors
pnpm lint -- --fix

# Re-stage and commit
git add .
git commit -m "feat: your feature"
```

### Merge Conflicts

```bash
# Update branch
git fetch upstream
git rebase upstream/main

# Resolve conflicts, then
git add .
git rebase --continue
```

### Tests Failing

```bash
# Run specific test
pnpm test -- src/path/to/test.test.ts

# Debug
pnpm test -- --debug

# Coverage report
pnpm test -- --coverage
```

## Support

### Need Help?

1. Check existing issues and PRs
2. Read documentation in `docs/`
3. Ask in discussions
4. Review similar implementations

### Report Issues

Use GitHub Issues with:
- Clear title
- Description of expected vs actual behavior
- Steps to reproduce
- Screenshots if applicable
- System information

## Recognition

Contributors are recognized in:
- Commit history
- Release notes
- CONTRIBUTORS.md (when created)

## License

By contributing, you agree that your contributions will be licensed under the project's license (PROPRIETARY).

---

Thank you for contributing to City Doctors! 🎉
