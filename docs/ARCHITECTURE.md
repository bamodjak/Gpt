# City Doctors Platform Architecture

## Overview

City Doctors is a multi-app platform built as a monorepo using pnpm, Turbo, and TypeScript.

## Repository Structure

```
city-doctors-monorepo/
├── apps/
│   ├── backend/          # Express.js API service
│   ├── mobile/           # React Native mobile app
│   └── admin/            # React admin dashboard
├── docs/                 # Platform documentation
├── legacy/               # Legacy Python generator code
├── docker-compose.yml    # Infrastructure services
├── package.json          # Root workspace configuration
├── tsconfig.json         # Root TypeScript configuration
└── turbo.json           # Turbo build orchestration
```

## Technology Stack

### Frontend
- **Framework**: React 18
- **Mobile**: React Native
- **Language**: TypeScript
- **Build Tools**: Vite
- **Styling**: CSS

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Runtime**: Node.js 18+

### Infrastructure
- **Database**: PostgreSQL 16
- **Cache**: Redis 7
- **Object Storage**: MinIO (S3-compatible)
- **AWS Services**: LocalStack
- **Containerization**: Docker & Docker Compose

### Development Tools
- **Package Manager**: pnpm
- **Monorepo Tool**: Turbo
- **TypeScript**: 5.3+
- **Linting**: ESLint
- **Formatting**: Prettier
- **Git Hooks**: Husky
- **Commit Linting**: commitlint

## Architecture Layers

### Presentation Layer
- **Admin Dashboard** (`apps/admin`): Web-based admin interface
- **Mobile App** (`apps/mobile`): Cross-platform mobile application

### API Layer
- **Backend API** (`apps/backend`): RESTful API service with Express.js

### Data Layer
- **PostgreSQL**: Primary relational database
- **Redis**: Caching and session management
- **MinIO**: File storage (S3-compatible)
- **LocalStack**: AWS services emulation for development

## Development Workflow

1. **Monorepo Setup**: All apps share configuration files at the root
2. **Shared Dependencies**: Common packages managed via pnpm workspaces
3. **Build Orchestration**: Turbo handles build order and caching
4. **Code Quality**: ESLint and Prettier enforce consistency
5. **Pre-commit Hooks**: Husky runs linting and tests before commits

## Service Communication

- **Frontend → Backend**: HTTP/REST
- **Backend → PostgreSQL**: Direct connection
- **Backend → Redis**: Session/cache storage
- **Backend → MinIO**: File operations
- **All Services**: Connected via Docker network

## Development Environment

### Local Infrastructure
Services are provided via `docker-compose.yml`:
- PostgreSQL for data persistence
- Redis for caching
- MinIO for file storage
- LocalStack for AWS service emulation

### Running Locally

1. Start infrastructure:
   ```bash
   pnpm docker:up
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run all apps in development mode:
   ```bash
   pnpm dev
   ```

## Deployment Strategy

Each app can be deployed independently:
- **Backend**: Docker container with Node.js runtime
- **Admin Dashboard**: Static files served via CDN or web server
- **Mobile**: Native builds for iOS/Android or via Expo

## Scalability Considerations

- **Horizontal Scaling**: Backend can be scaled behind load balancer
- **Database**: PostgreSQL with connection pooling via PgBouncer
- **Caching**: Redis for session/cache distribution
- **Object Storage**: MinIO with multi-node setup for production
- **CDN**: Static assets can be served via CDN for faster delivery
