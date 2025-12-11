# Setup Instructions

## Quick Start

Follow these steps to get the backend API running:

### 1. Install Dependencies

```bash
cd apps/backend
npm install
```

### 2. Setup Environment

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your actual credentials (for development, the defaults work).

### 3. Start Docker Services

Start PostgreSQL and Redis:

```bash
docker compose up -d
```

Verify containers are running:

```bash
docker ps
```

You should see:
- `medical_appointments_postgres` on port 5432
- `medical_appointments_redis` on port 6379

### 4. Generate Prisma Client

```bash
npm run prisma:generate
```

### 5. Run Database Migration

```bash
npm run prisma:migrate -- --name init
```

### 6. Seed Database

This creates default users (admin, doctor, patient) and sample data:

```bash
npm run prisma:seed
```

Default credentials after seeding:
- Admin: `admin@example.com` / `password123`
- Doctor: `doctor@example.com` / `password123`
- Patient: `patient@example.com` / `password123`

### 7. Run Tests

```bash
npm test
```

Expected output: All tests should pass (17+ tests)

### 8. Start Development Server

```bash
npm run start:dev
```

The API will be available at: `http://localhost:3000`

Swagger docs: `http://localhost:3000/api/docs`

## Verification Steps

### 1. Check API Health

Open your browser and visit:
- `http://localhost:3000/api/docs` - You should see the Swagger UI

### 2. Test Authentication Flow

Using the Swagger UI or Postman:

1. **Register a new user** - `POST /auth/register`
2. **Verify OTP** (check console logs for code) - `POST /auth/verify-otp`
3. **Login** - `POST /auth/login`
4. **Use the access token** for authenticated requests

### 3. Test Doctor Search

1. Get all cities - `GET /cities`
2. Get all specialties - `GET /specialties`
3. Search doctors - `GET /doctors?cityId=xxx&specialtyId=yyy`

### 4. Test Appointment Flow

1. Login as patient
2. Create appointment - `POST /appointments`
3. Login as doctor
4. Confirm appointment - `POST /appointments/:id/confirm`
5. Complete appointment - `POST /appointments/:id/complete`
6. Login as patient
7. Create review - `POST /reviews`

### 5. Test Admin Analytics

1. Login as admin (`admin@example.com`)
2. Get dashboard stats - `GET /admin/dashboard`
3. Get top rated doctors - `GET /admin/doctors/top-rated`

## Troubleshooting

### Database Connection Issues

If you get database connection errors:

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# Check logs
docker logs medical_appointments_postgres

# Restart containers
docker compose restart
```

### Redis Connection Issues

```bash
# Check if Redis is running
docker ps | grep redis

# Test Redis connection
docker exec -it medical_appointments_redis redis-cli ping
# Should return: PONG
```

### Prisma Issues

If Prisma client is out of sync:

```bash
npm run prisma:generate
```

If migrations fail:

```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Or manually drop and recreate
docker compose down -v
docker compose up -d
npm run prisma:migrate -- --name init
npm run prisma:seed
```

### Port Already in Use

If port 3000, 5432, or 6379 is already in use:

```bash
# Find process using port
lsof -i :3000
lsof -i :5432
lsof -i :6379

# Kill process or change port in .env
```

## Development Workflow

### Making Schema Changes

1. Edit `prisma/schema.prisma`
2. Create migration: `npm run prisma:migrate -- --name your_migration_name`
3. Regenerate client: `npm run prisma:generate`

### Adding New Modules

```bash
# Use NestJS CLI
npx nest generate module module-name
npx nest generate service module-name
npx nest generate controller module-name
```

### Running in Watch Mode

```bash
npm run start:dev
```

The server will automatically restart on file changes.

### Viewing Database

```bash
npm run prisma:studio
```

Opens Prisma Studio at `http://localhost:5555`

## Testing

### Run all tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

### Run tests with coverage

```bash
npm run test:cov
```

Coverage report will be in `coverage/` directory.

### Run specific test file

```bash
npm test -- auth.service.spec.ts
```

## Production Deployment

### 1. Build

```bash
npm run build
```

### 2. Set Production Environment

Update `.env` with production values:
- Strong JWT secrets
- Production database URL
- Real AWS S3 credentials
- Real SMTP/Twilio credentials

### 3. Run Migrations

```bash
npm run prisma:migrate deploy
```

### 4. Start Production Server

```bash
npm run start:prod
```

Or use PM2:

```bash
npm install -g pm2
pm2 start dist/main.js --name medical-api
```

## Docker Production Build

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
RUN npm run prisma:generate
CMD ["npm", "run", "start:prod"]
```

Build and run:

```bash
docker build -t medical-api .
docker run -p 3000:3000 --env-file .env medical-api
```

## Support

For issues or questions, refer to:
- NestJS docs: https://docs.nestjs.com
- Prisma docs: https://www.prisma.io/docs
- Project README: [README.md](./README.md)
