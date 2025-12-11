# Quick Start Guide

Get up and running with City Doctors in 5 minutes!

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- pnpm 8+ (`npm install -g pnpm@8`)
- Docker Desktop ([Download](https://www.docker.com/products/docker-desktop))
- Git

## 1️⃣ Clone & Install (2 minutes)

```bash
# Clone repository
git clone <repository-url>
cd city-doctors-monorepo

# Install all dependencies
pnpm install
```

## 2️⃣ Environment Setup (1 minute)

```bash
# Copy environment template
cp .env.example .env.local

# Edit if needed (optional - defaults work for development)
# nano .env.local
```

## 3️⃣ Start Infrastructure (1 minute)

```bash
# Start Docker services
pnpm docker:up

# Wait for services to be ready (~30 seconds)
pnpm docker:logs
```

Press `Ctrl+C` when ready (services run in background).

## 4️⃣ Run Applications (1 minute)

### Option A: Run All Apps in Parallel
```bash
pnpm dev
```

Access:
- **Backend API**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3002
- **PostgreSQL**: localhost:5432

### Option B: Run Individual Apps
```bash
# Backend only
pnpm --filter @city-doctors/backend dev

# Admin Dashboard only
pnpm --filter @city-doctors/admin dev

# Mobile app
pnpm --filter @city-doctors/mobile dev
```

## 🧪 Verify Everything Works

### Check Backend API
```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "City Doctors Backend API",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Check Admin Dashboard
Open http://localhost:3002 in your browser.

### Check Database
```bash
# From your machine (requires psql)
psql -h localhost -U postgres -d city_doctors

# Or use Docker
docker-compose exec postgres psql -U postgres -d city_doctors
```

## 📚 Common Commands

### Development
```bash
pnpm dev              # Run all apps
pnpm build            # Build all apps
pnpm lint             # Check code quality
pnpm format           # Auto-fix formatting
pnpm type-check       # TypeScript checking
pnpm test             # Run tests
```

### Infrastructure
```bash
pnpm docker:up        # Start services
pnpm docker:down      # Stop services
pnpm docker:logs      # View logs
```

### Per-App Commands
```bash
pnpm --filter @city-doctors/backend dev
pnpm --filter @city-doctors/admin build
pnpm --filter @city-doctors/mobile test
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find what's using port 3000
lsof -i :3000
# Kill process
kill -9 <PID>
```

### Docker Won't Start
```bash
# Restart Docker Desktop
# Or from command line:
docker-compose down -v
pnpm docker:up
```

### Dependencies Issue
```bash
pnpm clean
pnpm install
```

### Type Errors
```bash
pnpm type-check
```

## 📖 Full Documentation

For detailed information, see:
- [Main README](README.md) - Full project overview
- [Development Guide](docs/DEVELOPMENT.md) - Detailed setup and workflow
- [Infrastructure Guide](docs/INFRASTRUCTURE.md) - Docker services
- [Architecture](docs/ARCHITECTURE.md) - System design

## 💡 Next Steps

1. **Read** the [Development Guide](docs/DEVELOPMENT.md)
2. **Explore** the app structure in `apps/`
3. **Review** [Coding Standards](docs/DEVELOPMENT.md#coding-standards)
4. **Create** a feature branch: `git checkout -b feat/feature-name`
5. **Start** developing!

## 🚀 Useful Tips

### Hot Reload
All apps support hot reload in dev mode. Edit files and see changes instantly.

### Linting Before Commit
Pre-commit hooks automatically format and lint your code.

### Type Checking
Run before pushing:
```bash
pnpm type-check
```

### Generate Codes (Legacy)
Original Python generator is in `legacy/`:
```bash
cd legacy
python3 generator.py
```

## ✅ You're Ready!

You now have:
- ✅ All dependencies installed
- ✅ Docker infrastructure running
- ✅ All apps ready to develop
- ✅ Git hooks configured
- ✅ Hot reload enabled

**Happy coding!** 🎉

---

Need help? Check the full [README](README.md) or [Development Guide](docs/DEVELOPMENT.md).
