# Infrastructure Setup and Management

## Overview

The City Doctors platform uses Docker Compose to manage local development infrastructure, providing all necessary services out of the box.

## Services

### PostgreSQL Database

A PostgreSQL 16 relational database for persistent data storage.

**Configuration:**
- Image: `postgres:16-alpine`
- Port: `5432`
- Default User: `postgres`
- Default Password: `postgres` (change in production)
- Database: `city_doctors`

**Environment Variables:**
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=city_doctors
```

**Health Check:**
```bash
pg_isready -U postgres -h localhost
```

**Useful Commands:**
```bash
# Connect with psql
psql -h localhost -U postgres -d city_doctors

# Create backup
pg_dump -h localhost -U postgres city_doctors > backup.sql

# Restore backup
psql -h localhost -U postgres city_doctors < backup.sql
```

### Redis Cache

High-performance in-memory data store for caching and sessions.

**Configuration:**
- Image: `redis:7-alpine`
- Port: `6379`
- Password: None (configure in production)

**Environment Variables:**
```
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD= # empty in development
```

**Health Check:**
```bash
redis-cli ping
```

**Useful Commands:**
```bash
# Connect to Redis CLI
redis-cli -h localhost

# Monitor commands
redis-cli monitor

# Check memory usage
redis-cli info memory
```

### MinIO Object Storage

S3-compatible object storage for file management.

**Configuration:**
- Image: `minio/minio:latest`
- API Port: `9000`
- Console Port: `9001`
- Default User: `minioadmin`
- Default Password: `minioadmin`

**Environment Variables:**
```
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=minioadmin
MINIO_HOST=localhost
MINIO_PORT=9000
MINIO_CONSOLE_PORT=9001
MINIO_BUCKET=city-doctors
```

**Access:**
- API: `http://localhost:9000`
- Console: `http://localhost:9001` (web UI)

**Useful Commands:**
```bash
# Create bucket using AWS CLI
aws s3 mb s3://city-doctors --endpoint-url http://localhost:9000

# List objects
aws s3 ls s3://city-doctors --endpoint-url http://localhost:9000

# Upload file
aws s3 cp file.txt s3://city-doctors/path/ --endpoint-url http://localhost:9000
```

### LocalStack

AWS services emulation for development (S3, SQS, SNS, DynamoDB, Lambda, API Gateway).

**Configuration:**
- Image: `localstack/localstack:latest`
- Port: `4566` (main)
- Port: `4571` (backup)

**Environment Variables:**
```
LOCALSTACK_ENDPOINT=http://localhost:4566
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=test
AWS_SECRET_ACCESS_KEY=test
```

**Enabled Services:**
- S3 (Simple Storage Service)
- SQS (Simple Queue Service)
- SNS (Simple Notification Service)
- DynamoDB (NoSQL Database)
- Lambda (Serverless Functions)
- API Gateway (API Management)

**Useful Commands:**
```bash
# List S3 buckets
aws s3 ls --endpoint-url http://localhost:4566

# Create SQS queue
aws sqs create-queue --queue-name test-queue --endpoint-url http://localhost:4566

# Send message to SQS
aws sqs send-message --queue-url http://localhost:4566/000000000000/test-queue \
  --message-body "Test message" --endpoint-url http://localhost:4566
```

## Docker Compose Commands

### Start Infrastructure

```bash
# Start all services
pnpm docker:up

# Start specific service
docker-compose up -d postgres
docker-compose up -d redis

# Start and view logs
docker-compose up postgres redis
```

### Stop Infrastructure

```bash
# Stop all services
pnpm docker:down

# Stop and remove volumes (clean reset)
docker-compose down -v

# Stop specific service
docker-compose stop postgres
```

### View Logs

```bash
# View all logs
pnpm docker:logs

# View specific service logs
docker-compose logs -f postgres
docker-compose logs -f redis

# View last 100 lines
docker-compose logs --tail 100 backend
```

### Container Management

```bash
# List running containers
docker-compose ps

# Execute command in container
docker-compose exec postgres psql -U postgres

# Shell access
docker-compose exec redis sh

# Container stats
docker-compose stats
```

## Data Persistence

### Volumes

All services use named volumes for data persistence:

```yaml
volumes:
  postgres_data:     # PostgreSQL data
  redis_data:        # Redis snapshots
  minio_data:        # MinIO objects
  localstack_data:   # LocalStack state
```

**Important:**
- Volumes persist data between container restarts
- `docker-compose down -v` removes all volumes
- Back up important data before cleaning volumes

### Backup and Restore

#### PostgreSQL Backup
```bash
# Create backup
docker-compose exec postgres pg_dump -U postgres city_doctors > backup.sql

# Restore from backup
cat backup.sql | docker-compose exec -T postgres psql -U postgres city_doctors
```

#### MinIO Backup
```bash
# Sync to local directory
aws s3 sync s3://city-doctors ./backup --endpoint-url http://localhost:9000
```

## Network Configuration

All services are connected via the `city-doctors-network` bridge network, enabling service-to-service communication using service names.

**Example connection strings:**
```
PostgreSQL: postgresql://postgres:postgres@postgres:5432/city_doctors
Redis:      redis://redis:6379
MinIO:      http://minio:9000
```

## Security Considerations

### Development

- Default credentials provided for convenience
- Services bind to localhost only
- No TLS/SSL in development

### Production

Before deploying to production:

1. **Change all default passwords**
   ```bash
   # Update .env with strong passwords
   DB_PASSWORD=<strong-password>
   REDIS_PASSWORD=<strong-password>
   MINIO_ROOT_PASSWORD=<strong-password>
   ```

2. **Enable authentication**
   - PostgreSQL: Use pg_hba.conf for access control
   - Redis: Configure requirepass
   - MinIO: Use strong access keys

3. **Use proper networking**
   - Don't expose services to public internet
   - Use VPC/private networks
   - Configure firewall rules

4. **Enable encryption**
   - PostgreSQL: Use SSL connections
   - MinIO: Enable TLS
   - Redis: Use TLS with authentication

5. **Monitor and log**
   - Enable detailed logging
   - Set up monitoring/alerting
   - Regular security audits

## Troubleshooting

### Service Won't Start

```bash
# Check logs
docker-compose logs postgres

# Check if port is in use
lsof -i :5432

# Rebuild container
docker-compose up --build postgres
```

### Connection Refused

```bash
# Verify service is running
docker-compose ps

# Check service health
docker-compose ps | grep postgres

# Wait for container startup
sleep 10
```

### Data Loss

```bash
# Check volume status
docker volume ls
docker volume inspect city-doctors-monorepo_postgres_data

# Recreate volume if needed
docker volume rm city-doctors-monorepo_postgres_data
docker-compose up postgres
```

### Resource Issues

```bash
# Check Docker resources
docker stats

# Limit memory/CPU in docker-compose.yml
services:
  postgres:
    mem_limit: 1g
    cpus: 1
```

## Monitoring and Metrics

### PostgreSQL
```bash
# Connection count
docker-compose exec postgres psql -U postgres -c \
  "SELECT count(*) FROM pg_stat_activity;"

# Database size
docker-compose exec postgres psql -U postgres -c \
  "SELECT pg_size_pretty(pg_database_size('city_doctors'));"
```

### Redis
```bash
# Memory usage
docker-compose exec redis redis-cli info memory

# Key count
docker-compose exec redis redis-cli dbsize

# Current commands
docker-compose exec redis redis-cli monitor
```

### MinIO
- Access web console: http://localhost:9001
- View bucket stats and usage

## Advanced Configuration

### Extending Services

To add new services to docker-compose.yml:

```yaml
services:
  new-service:
    image: new-service:latest
    container_name: city_doctors_new_service
    ports:
      - "7000:7000"
    environment:
      CONFIG_VAR: value
    networks:
      - city-doctors-network
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:7000/health"]
      interval: 10s
      timeout: 5s
      retries: 5
```

### Using Environment-Specific Compose Files

```bash
# Development
docker-compose -f docker-compose.yml up

# Testing
docker-compose -f docker-compose.test.yml up

# Production (use docker-compose.prod.yml)
docker-compose -f docker-compose.prod.yml up
```

## References

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Redis Documentation](https://redis.io/documentation)
- [MinIO Documentation](https://min.io/docs/)
- [LocalStack Documentation](https://docs.localstack.cloud/)
