# GymTracker MVP - Fitness Tracking Application

Monorepo-based fitness tracking application with NestJS backend, React Native mobile app, and Next.js admin panel.

## 🏗️ Project Structure

```
/
├── backend/          # NestJS API + Prisma + PostgreSQL
├── mobile/           # React Native app (primary product)
├── admin/            # Next.js admin panel
├── packages/types/   # Shared TypeScript types
└── docker-compose.yml
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20.x LTS
- pnpm 8.x or higher
- Docker & Docker Compose
- Git

### Installation

1. **Install pnpm** (if not installed):
```bash
npm install -g pnpm
```

2. **Install dependencies**:
```bash
pnpm install
```

3. **Setup environment variables**:
```bash
# Backend
cp backend/.env.example backend/.env

# Admin
cp admin/.env.example admin/.env
```

Edit `backend/.env` and configure:
- `DATABASE_URL` (PostgreSQL connection)
- `JWT_SECRET` (change to secure random string)
- SMTP settings (for password reset emails)

### Database Setup

1. **Start PostgreSQL**:
```bash
docker-compose up -d postgres
```

2. **Run migrations**:
```bash
cd backend
pnpm prisma migrate dev --name init
```

3. **Seed database** (creates admin user + exercise library):
```bash
cd backend
pnpm prisma db seed
```

Default admin credentials:
- Email: `admin@gymtracker.com`
- Password: `admin123`

### Running the Applications

#### Option 1: Docker Compose (Recommended)

```bash
docker-compose up
```

Services:
- PostgreSQL: `localhost:5432`
- Backend API: `http://localhost:3000`
- Admin Panel: `http://localhost:3001`

#### Option 2: Local Development

**Terminal 1 - Backend**:
```bash
cd backend
pnpm dev
```

**Terminal 2 - Admin Panel**:
```bash
cd admin
pnpm dev
```

**Terminal 3 - Mobile App**:
```bash
cd mobile
pnpm start

# In another terminal:
pnpm ios    # for iOS
pnpm android  # for Android
```

## 📦 Available Scripts

### Root Level

```bash
pnpm install          # Install all workspace dependencies
pnpm dev:backend      # Run backend in dev mode
pnpm dev:admin        # Run admin panel in dev mode
pnpm dev:mobile       # Run mobile app
pnpm build:all        # Build all packages
```

### Backend

```bash
pnpm dev              # Start dev server with hot reload
pnpm build            # Build for production
pnpm start            # Start production server
pnpm prisma:generate  # Generate Prisma Client
pnpm prisma:migrate   # Run migrations
pnpm prisma:studio    # Open Prisma Studio
pnpm prisma:seed      # Seed database
```

### Mobile

```bash
pnpm start            # Start Metro bundler
pnpm ios              # Run on iOS simulator
pnpm android          # Run on Android emulator
pnpm clean            # Clean build artifacts
```

### Admin

```bash
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
```

## 🗄️ Database Schema

### Core Entities

1. **User** - User accounts and fitness profiles
2. **Routine** - Workout routines created by admins
3. **Exercise** - Exercise library (global)
4. **RoutineExercise** - Exercises programmed in routines
5. **WorkoutSession** - Training sessions performed by users
6. **WorkoutSet** - Individual sets logged during workouts

### Relationships

- User → Routine (one assigned routine)
- User → WorkoutSession (many sessions)
- Routine → RoutineExercise (many exercises)
- Exercise → RoutineExercise (used in many routines)
- WorkoutSession → WorkoutSet (many sets)

## 🔧 Technology Stack

**Backend**:
- NestJS 10.x
- Prisma 5.x (ORM)
- PostgreSQL 15+
- JWT Authentication
- bcrypt (password hashing)

**Mobile**:
- React Native 0.73+
- React Navigation 6.x
- Axios (HTTP client)
- AsyncStorage (local storage)
- React Context API (state management)

**Admin**:
- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- Axios (HTTP client)

**Shared**:
- TypeScript 5.x
- pnpm workspaces

## 🧪 Testing

Per project constitution: **No tests in MVP** for rapid development. Manual testing and validation.

## 📚 API Documentation

Base URL: `http://localhost:3000/api/v1`

### Auth Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password
- `GET /auth/me` - Get current user

### User Endpoints
- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update user profile
- `GET /users` - Get all users (admin)
- `GET /users/:id` - Get user by ID (admin)
- `PUT /users/:id` - Update user (admin)

### Routine Endpoints
- `GET /routines/my-routine` - Get assigned routine
- `GET /routines/my-routine/today` - Get today's exercises
- `POST /routines` - Create routine (admin)
- `GET /routines` - List all routines (admin)
- `GET /routines/:id` - Get routine details (admin)
- `PUT /routines/:id` - Update routine (admin)
- `DELETE /routines/:id` - Delete routine (admin)
- `POST /routines/:id/exercises` - Add exercise to routine (admin)
- `POST /routines/:id/assign` - Assign routine to user (admin)

### Exercise Endpoints
- `GET /exercises` - List exercises
- `GET /exercises/:id` - Get exercise details
- `POST /exercises` - Create exercise (admin)
- `PUT /exercises/:id` - Update exercise (admin)
- `DELETE /exercises/:id` - Delete exercise (admin)

### Workout Endpoints
- `POST /workouts/sessions` - Start workout session
- `GET /workouts/sessions/active` - Get active session
- `PUT /workouts/sessions/:id` - Update session
- `POST /workouts/sessions/:id/sets` - Log set
- `GET /workouts/sessions` - Get workout history
- `GET /workouts/sessions/:id` - Get session details

### Progress Endpoints
- `GET /progress/exercises/:id/history` - Exercise history
- `GET /progress/exercises/:id/records` - Personal records
- `GET /progress/summary` - Progress summary
- `GET /progress/bodyweight` - Body weight evolution
- `GET /progress/volume` - Volume over time
- `GET /progress/frequency` - Workout frequency

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Verify PostgreSQL is running
docker-compose ps

# Check DATABASE_URL in backend/.env
# Should be: postgresql://gymtracker:password@localhost:5432/gymtracker

# Restart PostgreSQL
docker-compose restart postgres
```

### Mobile Can't Connect to API
- **iOS Simulator**: Use `http://localhost:3000`
- **Android Emulator**: Use `http://10.0.2.2:3000`
- **Physical Device**: Use your computer's local IP (e.g., `http://192.168.1.100:3000`)

### Port Already in Use
```bash
# Find process using port 3000 (Windows)
netstat -ano | findstr :3000

# Find process using port 3000 (Mac/Linux)
lsof -i :3000

# Kill process or change port in .env
```

## 📖 Documentation

Detailed documentation available in `/specs/001-gymtracker-mvp/`:
- `spec.md` - Feature specification
- `plan.md` - Implementation plan
- `data-model.md` - Database schema
- `contracts/` - API contracts
- `tasks.md` - Implementation tasks
- `quickstart.md` - Setup guide

## 🔐 Security Notes

- Change `JWT_SECRET` in production
- Use HTTPS in production
- Configure CORS_ORIGINS properly
- Never commit `.env` files

## 📝 License

Private project - All rights reserved

## 👥 Contributors

Developed with Claude Code and Specify workflow
