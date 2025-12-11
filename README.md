# City Doctors Platform

A comprehensive multi-app monorepo platform for City Doctors, featuring a backend API, admin dashboard, mobile application, and complete infrastructure setup.

## 🎯 Project Overview

City Doctors is organized as a modern monorepo using:
- **pnpm** for package management
- **Turbo** for build orchestration
- **TypeScript** for type safety
- **Docker Compose** for local infrastructure

The platform consists of:
- **Backend API** - Express.js RESTful API
- **Admin Dashboard** - React-based web interface
- **Mobile App** - React Native cross-platform application
- **Infrastructure** - PostgreSQL, Redis, MinIO, LocalStack

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Development](#development)
- [Infrastructure](#infrastructure)
- [Documentation](#documentation)
- [Contributing](#contributing)

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.x or higher
- **pnpm** 8.x or higher ([Install pnpm](https://pnpm.io/installation))
- **Docker** and **Docker Compose** (for local infrastructure)
- **Git**

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd city-doctors-monorepo
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```

4. **Start infrastructure services:**
   ```bash
   pnpm docker:up
   ```

5. **Run all applications in development mode:**
   ```bash
   pnpm dev
   ```

### Access Applications

- **Backend API**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3002
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379
- **MinIO Console**: http://localhost:9001

## 📁 Project Structure

```
city-doctors-monorepo/
├── apps/
│   ├── backend/              # Express.js API service
│   │   ├── src/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── README.md
│   ├── mobile/               # React Native mobile app
│   │   ├── src/
│   │   ├── package.json
│   │   └── README.md
│   └── admin/                # React admin dashboard
│       ├── src/
│       ├── index.html
│       ├── vite.config.ts
│       ├── package.json
│       └── README.md
├── docs/                     # Platform documentation
│   ├── ARCHITECTURE.md
│   ├── DEVELOPMENT.md
│   ├── INFRASTRUCTURE.md
│   └── README.md
├── legacy/                   # Legacy Python generator
│   ├── generator.py
│   └── test_generator.py
├── .husky/                   # Git hooks
├── docker-compose.yml        # Infrastructure definition
├── .env.example              # Environment variables template
├── package.json              # Root workspace configuration
├── pnpm-workspace.yaml       # pnpm workspace configuration
├── turbo.json                # Turbo build orchestration
├── tsconfig.json             # Root TypeScript configuration
├── .eslintrc.json            # ESLint configuration
├── prettier.config.js        # Prettier configuration
├── commitlint.config.js      # Commit lint configuration
└── .gitignore                # Git ignore rules
```

## 🛠️ Technology Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool (Admin) |
| React Native | Mobile development |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| TypeScript | Type safety |
| PostgreSQL | Primary database |
| Redis | Caching layer |

### Infrastructure
| Service | Purpose |
|---------|---------|
| PostgreSQL 16 | Relational database |
| Redis 7 | Cache & sessions |
| MinIO | S3-compatible storage |
| LocalStack | AWS services emulation |
| Docker | Containerization |

### Development Tools
| Tool | Purpose |
|------|---------|
| pnpm | Package manager |
| Turbo | Build orchestration |
| TypeScript | Type checking |
| ESLint | Code linting |
| Prettier | Code formatting |
| Husky | Git hooks |
| commitlint | Commit validation |

## 💻 Development

### Common Commands

```bash
# Install dependencies
pnpm install

# Development mode (all apps)
pnpm dev

# Build all applications
pnpm build

# Linting
pnpm lint

# Format code
pnpm format

# Type checking
pnpm type-check

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Clean build artifacts
pnpm clean
```

### Working with Specific Apps

```bash
# Backend only
pnpm --filter @city-doctors/backend dev
pnpm --filter @city-doctors/backend build
pnpm --filter @city-doctors/backend test

# Admin Dashboard only
pnpm --filter @city-doctors/admin dev
pnpm --filter @city-doctors/admin build

# Mobile app only
pnpm --filter @city-doctors/mobile dev
```

### Git Workflow

This project follows **Conventional Commits** for commit messages:

```bash
feat(backend): add user authentication
fix(admin): resolve dashboard styling
docs: update README
refactor(mobile): improve navigation
```

**Commit Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `ci`, `revert`

**Pre-commit Hooks**:
- Automatic code formatting with Prettier
- ESLint validation
- Commit message validation with commitlint

## 🐳 Infrastructure

### Docker Services

The `docker-compose.yml` provides four main services:

#### PostgreSQL Database
```bash
# Start: pnpm docker:up
# Connection: postgresql://postgres:postgres@localhost:5432/city_doctors
# Web Client: Connect via pgAdmin (not included)
```

#### Redis Cache
```bash
# Start: pnpm docker:up
# Connection: redis://localhost:6379
# Monitor: redis-cli monitor
```

#### MinIO Object Storage
```bash
# Start: pnpm docker:up
# API: http://localhost:9000
# Console: http://localhost:9001 (UI)
# Login: minioadmin / minioadmin
```

#### LocalStack (AWS Services)
```bash
# Start: pnpm docker:up
# Endpoint: http://localhost:4566
# Services: S3, SQS, SNS, DynamoDB, Lambda, API Gateway
```

### Infrastructure Commands

```bash
# Start all services
pnpm docker:up

# Stop all services
pnpm docker:down

# View logs
pnpm docker:logs

# Stop and clean volumes
docker-compose down -v
```

### Environment Variables

Copy `.env.example` to `.env.local` and customize:

```env
# Database
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=city_doctors
DB_HOST=localhost
DB_PORT=5432

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# MinIO
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=minioadmin
MINIO_HOST=localhost
MINIO_PORT=9000

# LocalStack
LOCALSTACK_ENDPOINT=http://localhost:4566
AWS_REGION=us-east-1

# Apps
BACKEND_PORT=3000
ADMIN_PORT=3002
NODE_ENV=development
```

## 📚 Documentation

Comprehensive documentation is available in the `docs/` directory:

- **[ARCHITECTURE.md](docs/ARCHITECTURE.md)** - System design and technology overview
- **[DEVELOPMENT.md](docs/DEVELOPMENT.md)** - Development setup and guidelines
- **[INFRASTRUCTURE.md](docs/INFRASTRUCTURE.md)** - Infrastructure management and troubleshooting

### App-Specific READMEs

- [Backend README](apps/backend/README.md)
- [Admin README](apps/admin/README.md)
- [Mobile README](apps/mobile/README.md)

### Legacy Code

The original Python generator code is preserved in the `legacy/` directory:
- `legacy/generator.py` - Original generator script
- `legacy/test_generator.py` - Test suite

## 📖 Development Guidelines

### Code Standards
- **TypeScript**: Strict mode enabled, explicit return types
- **Naming**: Files (kebab-case), Classes (PascalCase), Functions (camelCase)
- **Style**: 2-space indentation, single quotes, 100-char line limit
- **Testing**: Aim for >80% coverage, test alongside source code

### Commit Messages
Follow [Conventional Commits](https://www.conventionalcommits.org/):
```
<type>(<scope>): <description>

<body>

<footer>
```

### Pull Request Process
1. Create feature branch: `git checkout -b feat/description`
2. Make changes following code standards
3. Ensure all tests pass: `pnpm test`
4. Ensure linting passes: `pnpm lint`
5. Submit PR with detailed description

## 🔧 Troubleshooting

### Port Already in Use
```bash
# macOS/Linux: Find and kill process
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Docker Issues
```bash
# View logs
pnpm docker:logs

# Restart services
docker-compose down -v && pnpm docker:up

# Check container status
docker-compose ps
```

### Dependency Issues
```bash
# Clean reinstall
pnpm clean
pnpm install
```

### Type Errors
```bash
# Check types in all apps
pnpm type-check

# Check specific app
pnpm --filter @city-doctors/backend type-check
```

## 🤝 Contributing

1. Ensure your code follows project standards
2. Write tests for new features
3. Update documentation as needed
4. Follow commit message conventions
5. Pass all pre-commit hooks before pushing

## 📄 License

PROPRIETARY - All rights reserved

## 🔗 Links

- [pnpm Documentation](https://pnpm.io/)
- [Turbo Documentation](https://turbo.build/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Docker Documentation](https://docs.docker.com/)

## 📧 Support

For questions or issues, please contact the City Doctors team.

---

**Last Updated**: 2024
**Status**: Active Development
