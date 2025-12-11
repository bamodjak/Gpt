# Medical Appointments Backend API

A comprehensive NestJS backend API for a medical appointment booking system with authentication, RBAC, real-time notifications, and advanced features.

## Features

- 🔐 **Authentication & Authorization**
  - JWT access and refresh tokens
  - OTP verification via email/SMS
  - Role-based access control (Patient, Doctor, Admin)
  
- 👥 **User Management**
  - User registration and profile management
  - Multiple user roles with different permissions
  
- 👨‍⚕️ **Doctor Management**
  - Doctor profiles with specialties and availability
  - Redis-cached doctor search
  - Rating and review system
  
- 📅 **Appointment System**
  - Create, confirm, reject, cancel, and complete workflows
  - Double-booking prevention with transactions
  - Appointment status tracking
  
- ⭐ **Reviews & Ratings**
  - Patient reviews for doctors
  - Automatic rating aggregation
  - Anonymous review option
  
- 📊 **Admin Analytics**
  - Dashboard statistics
  - User growth tracking
  - Top-rated doctors
  - Appointment analytics
  
- 🔔 **Notifications**
  - Email notifications via SMTP
  - SMS notifications via Twilio
  - Event-driven notification system
  
- 💾 **Storage**
  - AWS S3 integration for file uploads
  - Signed URL generation
  
- ⚡ **Performance & Security**
  - Redis caching
  - Rate limiting
  - Input validation
  - Structured error handling
  
- 📖 **API Documentation**
  - Swagger/OpenAPI documentation
  - Postman collection included

## Tech Stack

- **Framework**: NestJS 10
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis
- **Storage**: AWS S3
- **Authentication**: JWT with Passport
- **Notifications**: Nodemailer, Twilio
- **Documentation**: Swagger
- **Testing**: Jest

## Prerequisites

- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15
- Redis 7

## Installation

1. Clone the repository and navigate to the backend directory:
```bash
cd apps/backend
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration

5. Start databases with Docker:
```bash
docker-compose up -d
```

6. Generate Prisma client:
```bash
npm run prisma:generate
```

7. Run database migrations:
```bash
npm run prisma:migrate
```

8. Seed the database:
```bash
npm run prisma:seed
```

## Running the Application

### Development
```bash
npm run start:dev
```

### Production
```bash
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

Swagger documentation: `http://localhost:3000/api/docs`

## Testing

### Run all tests
```bash
npm test
```

### Run tests with coverage
```bash
npm run test:cov
```

### Run tests in watch mode
```bash
npm run test:watch
```

## Database Management

### Create a new migration
```bash
npm run prisma:migrate
```

### Open Prisma Studio
```bash
npm run prisma:studio
```

### Seed database
```bash
npm run prisma:seed
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/verify-otp` - Verify OTP code
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user

### Users
- `GET /users/me` - Get current user profile
- `PATCH /users/me` - Update current user profile
- `GET /users/:id` - Get user by ID
- `DELETE /users/:id` - Delete user

### Doctors
- `GET /doctors` - Search doctors (with filters)
- `GET /doctors/:id` - Get doctor details
- `GET /doctors/:id/availability` - Get doctor availability
- `PATCH /doctors/:id` - Update doctor profile
- `DELETE /doctors/:id` - Delete doctor profile

### Appointments
- `POST /appointments` - Create appointment
- `GET /appointments` - Get user's appointments
- `GET /appointments/:id` - Get appointment details
- `PATCH /appointments/:id` - Update appointment
- `POST /appointments/:id/confirm` - Confirm appointment (Doctor/Admin)
- `POST /appointments/:id/reject` - Reject appointment (Doctor/Admin)
- `POST /appointments/:id/cancel` - Cancel appointment
- `POST /appointments/:id/complete` - Complete appointment (Doctor/Admin)

### Reviews
- `POST /reviews` - Create review (Patient)
- `GET /reviews/doctor/:doctorId` - Get doctor reviews
- `GET /reviews/:id` - Get review details
- `PATCH /reviews/:id` - Update review
- `DELETE /reviews/:id` - Delete review

### Cities & Specialties
- `GET /cities` - Get all cities
- `GET /cities/:id` - Get city by ID
- `GET /specialties` - Get all specialties
- `GET /specialties/:id` - Get specialty by ID

### Admin
- `GET /admin/dashboard` - Get dashboard statistics
- `GET /admin/appointments/by-status` - Get appointments by status
- `GET /admin/doctors/top-rated` - Get top-rated doctors
- `GET /admin/appointments/recent` - Get recent appointments
- `GET /admin/users/growth` - Get user growth data

## Default Users (After Seeding)

### Admin
- Email: `admin@example.com`
- Password: `password123`

### Doctor
- Email: `doctor@example.com`
- Password: `password123`

### Patient
- Email: `patient@example.com`
- Password: `password123`

## Database Schema

### Main Entities
- **User** - User accounts with roles (Patient, Doctor, Admin)
- **Doctor** - Doctor profiles linked to users
- **Appointment** - Appointment bookings
- **Review** - Doctor reviews by patients
- **City** - Available cities
- **Specialty** - Medical specialties
- **DoctorSpecialty** - Many-to-many relation
- **DoctorAvailability** - Doctor working hours
- **OtpCode** - OTP verification codes

## Key Features Implementation

### Appointment Workflow
1. Patient creates appointment (PENDING)
2. Doctor confirms or rejects
3. Either party can cancel
4. Doctor marks as complete
5. Patient can leave review

### Double-Booking Prevention
- Transaction-based checks
- Validates existing appointments at same time slot
- Prevents race conditions

### RBAC Implementation
- Role-based guards
- Route-level permissions
- User role validation

### Caching Strategy
- Redis cache for doctor searches
- 5-minute TTL
- Automatic cache invalidation

### Notification System
- Event-driven architecture
- Email and SMS adapters
- Async notification delivery

## Project Structure

```
src/
├── admin/              # Admin analytics module
├── appointments/       # Appointment management
├── auth/              # Authentication & authorization
│   ├── decorators/    # Custom decorators
│   ├── dto/          # Data transfer objects
│   ├── guards/       # Auth guards
│   └── strategies/   # Passport strategies
├── cities/           # Cities management
├── doctors/          # Doctor profiles
├── notifications/    # Email & SMS services
├── prisma/          # Prisma service
├── redis/           # Redis service
├── reviews/         # Review system
├── specialties/     # Medical specialties
├── storage/         # S3 storage service
└── users/           # User management
```

## Environment Variables

See `.env.example` for all required environment variables:
- Database connection
- JWT secrets
- Redis configuration
- AWS S3 credentials
- SMTP settings
- Twilio credentials

## Postman Collection

Import `postman_collection.json` into Postman to test all API endpoints.

## Error Handling

The API uses structured error responses:
```json
{
  "statusCode": 400,
  "message": "Error message",
  "error": "Bad Request"
}
```

## Rate Limiting

- 10 requests per minute per IP
- Configurable in `app.module.ts`

## License

MIT
