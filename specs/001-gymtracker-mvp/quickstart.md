# Quickstart Guide: GymTracker MVP

**Date**: 2026-03-05
**Purpose**: Development environment setup and local development workflow

---

## Prerequisites

### Required Software

1. **Node.js 20.x LTS**
   ```bash
   node --version  # Should be v20.x.x
   ```

2. **pnpm** (Package Manager)
   ```bash
   npm install -g pnpm
   pnpm --version  # Should be 8.x or higher
   ```

3. **Docker & Docker Compose**
   ```bash
   docker --version
   docker-compose --version
   ```

4. **Git**
   ```bash
   git --version
   ```

### Optional (for mobile development)

5. **React Native Development Environment**
   - **iOS**: Xcode 15+ (macOS only)
   - **Android**: Android Studio with Android SDK

---

## Initial Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd gym
```

### 2. Install Dependencies

```bash
# Install all workspace dependencies
pnpm install
```

This installs dependencies for:
- `/backend`
- `/mobile`
- `/admin`
- `/packages/types`

### 3. Environment Configuration

#### Backend

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```env
# Database
DATABASE_URL="postgresql://gymtracker:password@localhost:5432/gymtracker"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=3000
NODE_ENV="development"

# Email (for password reset - configure SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="noreply@gymtracker.com"
```

#### Admin Panel

```bash
cp admin/.env.example admin/.env
```

Edit `admin/.env`:
```env
NEXT_PUBLIC_API_URL="http://localhost:3000/api/v1"
```

#### Mobile App

Edit `mobile/.env` (create if doesn't exist):
```env
API_URL="http://localhost:3000/api/v1"
```

**Note for mobile**:
- iOS Simulator: use `http://localhost:3000`
- Android Emulator: use `http://10.0.2.2:3000`
- Physical device: use your computer's local IP (e.g., `http://192.168.1.100:3000`)

---

## Database Setup

### 1. Start PostgreSQL with Docker

```bash
# Start PostgreSQL container
docker-compose up -d postgres
```

This starts PostgreSQL on `localhost:5432` with:
- Database: `gymtracker`
- User: `gymtracker`
- Password: `password`

### 2. Run Prisma Migrations

```bash
cd backend
pnpm prisma migrate dev --name init
```

This creates the database schema.

### 3. Seed Database

```bash
cd backend
pnpm prisma db seed
```

This populates:
- Exercise library (50-100 common exercises)
- Admin user (email: `admin@gymtracker.com`, password: `admin123`)

### 4. Verify Database

```bash
cd backend
pnpm prisma studio
```

Opens Prisma Studio at `http://localhost:5555` to browse database.

---

## Running the Applications

### Development Mode (All Services)

#### Option 1: Using Docker Compose (Backend + Admin)

```bash
# Start all containerized services
docker-compose up

# Or in detached mode
docker-compose up -d
```

Services:
- PostgreSQL: `localhost:5432`
- Backend API: `http://localhost:3000`
- Admin Panel: `http://localhost:3001`

#### Option 2: Local Development (No Docker)

Open 3 terminal windows:

**Terminal 1 - Backend**:
```bash
cd backend
pnpm dev
```
Backend runs on `http://localhost:3000`

**Terminal 2 - Admin Panel**:
```bash
cd admin
pnpm dev
```
Admin panel runs on `http://localhost:3001`

**Terminal 3 - Mobile App**:
```bash
cd mobile
pnpm start
```

Then in a new terminal:
```bash
# iOS
pnpm ios

# Android
pnpm android
```

---

## Verification

### 1. Backend API Health Check

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "database": "connected"
}
```

### 2. Test Admin Login

Navigate to `http://localhost:3001/login`

Credentials:
- Email: `admin@gymtracker.com`
- Password: `admin123`

### 3. Test Backend API

```bash
# Register new user
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "dni": "12345678"
  }'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 4. Test Mobile App

1. Open mobile app in simulator/emulator
2. Register a new user
3. Complete profile
4. Verify you can see "No routine assigned" message

---

## Project Structure Navigation

```
/
├── backend/          # NestJS API
│   ├── src/          # Source code
│   ├── prisma/       # Database schema and migrations
│   └── package.json
│
├── mobile/           # React Native app
│   ├── src/          # Source code
│   ├── android/      # Android native code
│   ├── ios/          # iOS native code
│   └── package.json
│
├── admin/            # Next.js admin panel
│   ├── app/          # App Router pages
│   ├── components/   # React components
│   └── package.json
│
├── packages/         # Shared packages
│   └── types/        # Shared TypeScript types
│       └── src/
│
├── docker-compose.yml
└── pnpm-workspace.yaml
```

---

## Development Workflow

### Making Changes

1. **Backend Changes**:
   - Edit files in `backend/src/`
   - NestJS hot-reloads automatically
   - Run Prisma migrations if schema changes: `pnpm prisma migrate dev`

2. **Mobile Changes**:
   - Edit files in `mobile/src/`
   - Metro bundler hot-reloads automatically
   - Shake device (or `Cmd+D`/`Ctrl+M`) for dev menu

3. **Admin Changes**:
   - Edit files in `admin/app/` or `admin/components/`
   - Next.js Fast Refresh hot-reloads automatically

4. **Shared Types Changes**:
   - Edit files in `packages/types/src/`
   - Run `pnpm build` in packages/types directory
   - Restart consuming applications to pick up changes

### Database Changes

```bash
cd backend

# 1. Edit prisma/schema.prisma
# 2. Create migration
pnpm prisma migrate dev --name <migration-name>

# 3. Generate Prisma Client
pnpm prisma generate
```

### Adding Dependencies

```bash
# Backend
pnpm --filter backend add <package>

# Mobile
pnpm --filter mobile add <package>

# Admin
pnpm --filter admin add <package>

# Shared types
pnpm --filter @gymtracker/types add <package>
```

---

## Common Commands

### Workspace Commands

```bash
# Install all dependencies
pnpm install

# Build all packages
pnpm -r build

# Run dev mode for specific package
pnpm --filter backend dev
pnpm --filter admin dev
pnpm --filter mobile start

# Add dependency to specific package
pnpm --filter backend add <package>

# Run command in all packages
pnpm -r <command>
```

### Backend Commands

```bash
cd backend

# Development
pnpm dev              # Start dev server with hot reload

# Database
pnpm prisma migrate dev     # Create and apply migration
pnpm prisma generate        # Generate Prisma Client
pnpm prisma studio          # Open Prisma Studio
pnpm prisma db seed         # Seed database

# Build
pnpm build                  # Build for production
pnpm start                  # Start production server
```

### Mobile Commands

```bash
cd mobile

# Development
pnpm start            # Start Metro bundler
pnpm ios              # Run on iOS simulator
pnpm android          # Run on Android emulator

# Clean
pnpm clean            # Clean build artifacts
```

### Admin Commands

```bash
cd admin

# Development
pnpm dev              # Start dev server

# Build
pnpm build            # Build for production
pnpm start            # Start production server
```

---

## Docker Commands

### Start Services

```bash
# Start all services
docker-compose up

# Start specific service
docker-compose up postgres
docker-compose up backend
docker-compose up admin

# Start in background
docker-compose up -d
```

### Stop Services

```bash
# Stop all services
docker-compose down

# Stop and remove volumes (WARNING: deletes database)
docker-compose down -v
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f postgres
```

### Rebuild Containers

```bash
# Rebuild all services
docker-compose build

# Rebuild specific service
docker-compose build backend
```

---

## Troubleshooting

### Database Connection Issues

**Problem**: Backend can't connect to PostgreSQL

**Solutions**:
```bash
# 1. Verify PostgreSQL is running
docker-compose ps

# 2. Check DATABASE_URL in backend/.env
# Should be: postgresql://gymtracker:password@localhost:5432/gymtracker

# 3. Restart PostgreSQL
docker-compose restart postgres
```

### Mobile App Can't Connect to API

**Problem**: Mobile app shows network error

**Solutions**:
1. **iOS Simulator**: API_URL should be `http://localhost:3000`
2. **Android Emulator**: API_URL should be `http://10.0.2.2:3000`
3. **Physical Device**:
   - Find your computer's local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
   - Use `http://<YOUR_LOCAL_IP>:3000`
   - Ensure phone and computer on same WiFi network

### Port Already in Use

**Problem**: Port 3000 or 5432 already in use

**Solutions**:
```bash
# Find process using port
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000

# Kill process or change port in .env files
```

### Prisma Generate Issues

**Problem**: Prisma Client types not updating

**Solutions**:
```bash
cd backend
pnpm prisma generate
# Restart TypeScript server in your IDE
```

### pnpm Workspace Issues

**Problem**: Dependencies not resolving

**Solutions**:
```bash
# Clean all node_modules
rm -rf node_modules backend/node_modules mobile/node_modules admin/node_modules packages/types/node_modules

# Clean pnpm store
pnpm store prune

# Reinstall
pnpm install
```

---

## Testing with Postman/Insomnia

### Import Collection

Use these example requests:

**POST** `http://localhost:3000/api/v1/auth/register`
```json
{
  "email": "user@example.com",
  "password": "password123",
  "dni": "12345678"
}
```

**POST** `http://localhost:3000/api/v1/auth/login`
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**GET** `http://localhost:3000/api/v1/routines/my-routine`
```
Authorization: Bearer <token_from_login>
```

---

## Next Steps

1. ✅ Environment setup complete
2. ✅ All services running
3. ✅ Database seeded
4. ⏭️ Start implementing features (run `/speckit.tasks` to generate task list)
5. ⏭️ Follow implementation tasks in priority order (P1 → P2 → P3)

---

## Additional Resources

- **Prisma Docs**: https://www.prisma.io/docs
- **NestJS Docs**: https://docs.nestjs.com
- **React Native Docs**: https://reactnative.dev/docs/getting-started
- **Next.js Docs**: https://nextjs.org/docs
- **pnpm Docs**: https://pnpm.io

---

## Need Help?

- Review the [implementation plan](./plan.md) for architecture details
- Check [data model](./data-model.md) for database schema
- Review [API contracts](./contracts/) for endpoint specifications
- Refer to [spec.md](./spec.md) for functional requirements
