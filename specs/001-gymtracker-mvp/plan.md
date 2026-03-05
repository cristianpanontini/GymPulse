# Implementation Plan: GymTracker MVP - Fitness Tracking Application

**Branch**: `001-gymtracker-mvp` | **Date**: 2026-03-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-gymtracker-mvp/spec.md`

**Note**: This plan defines the complete architecture for a monorepo-based fitness tracking system with backend API, mobile app, and admin panel.

## Summary

GymTracker MVP is a fitness tracking application that enables users to log workouts, track progress, and follow personalized training routines. The system consists of three main applications in a monorepo: a NestJS backend API (single source of truth), a React Native mobile app (primary user interface), and a Next.js admin panel (routine and user management). The backend uses Prisma ORM with PostgreSQL for data persistence, JWT for authentication, and exposes a RESTful API consumed by both mobile and admin clients. The monorepo structure uses pnpm workspaces with shared TypeScript types to ensure type safety across the entire stack.

**Primary User Flow**: User registers → Admin assigns routine → User views daily exercises → User logs sets (weight/reps) → System tracks progress over time.

**Technical Approach**: API-first design with backend as authority, mobile-first UX optimized for quick logging during workouts, containerized deployment with Docker Compose, and strict type safety end-to-end using TypeScript.

## Technical Context

**Language/Version**: TypeScript 5.x (Node.js 20.x LTS for backend, React Native 0.73+ for mobile, Next.js 14.x for admin)

**Primary Dependencies**:
- **Backend**: NestJS 10.x, Prisma 5.x, PostgreSQL 15+, passport-jwt, bcrypt, class-validator, class-transformer
- **Mobile**: React Native 0.73+, React Navigation 6.x, Axios, AsyncStorage, React Context API
- **Admin**: Next.js 14.x (App Router), React 18.x, Tailwind CSS 3.x, Axios
- **Shared**: TypeScript, ESLint, Prettier

**Storage**: PostgreSQL 15+ (primary database), AsyncStorage (mobile token/cache), Docker volumes (persistence)

**Testing**: Manual testing and validation for MVP (per constitution NO TESTS policy)

**Target Platform**:
- Backend: Linux/Docker containers
- Mobile: iOS 13+ and Android 8+ (React Native)
- Admin: Modern web browsers (Chrome, Firefox, Safari, Edge)

**Project Type**: Multi-application monorepo (web-service + mobile-app + admin-panel)

**Performance Goals**:
- API: <200ms response time for simple queries (p95)
- Mobile: <2s app startup on mid-range devices
- Mobile: 60 FPS UI animations
- Database: indexed queries for sub-50ms lookups

**Constraints**:
- Mobile app must work on 2-3 year old devices
- API must handle 100 concurrent users without degradation
- Workout logging flow must be <3 taps per set
- No offline support in MVP (internet required)
- No push notifications in MVP
- Text-only exercise descriptions (no images/videos in MVP)

**Scale/Scope**:
- Initial: 1-10 users (personal use)
- MVP target: 100 concurrent users
- 6 core database entities
- ~15 API endpoints
- 10-12 mobile screens
- 6-8 admin panel pages

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### ✅ Principle I: Monorepo Architecture with Clear Separation

**Status**: COMPLIANT

- Monorepo structure: `/backend`, `/mobile`, `/admin`, `/packages` ✅
- Backend is single source of truth (NestJS API) ✅
- Mobile is primary product ✅
- Admin is secondary management interface ✅
- Shared packages contain only types and validation schemas ✅
- Each application independently buildable/deployable ✅

### ✅ Principle II: API-First Design Pattern

**Status**: COMPLIANT

- All business logic in backend (NestJS) ✅
- RESTful API as contract between applications ✅
- Shared types in `/packages` define contracts ✅
- JWT authentication (stateless) ✅
- Mobile and admin consume same API ✅

### ✅ Principle III: Mobile-First User Experience

**Status**: COMPLIANT

- Mobile app is primary product (not web) ✅
- UX optimized for workout logging during training ✅
- Minimal taps for common actions (3 taps per set logged) ✅
- Touch-friendly controls (44x44px minimum) ✅

### ✅ Principle IV: Type-Safe Development End-to-End

**Status**: COMPLIANT

- TypeScript in backend, mobile, admin, packages ✅
- Shared types defined in `/packages/types` ✅
- API request/response types shared ✅
- Prisma generates types from schema ✅
- Runtime validation with class-validator in backend ✅

### ✅ Principle V: Data Integrity and Clear Relationships

**Status**: COMPLIANT

- PostgreSQL with normalized schema ✅
- Foreign keys for all relationships ✅
- Core entities: User, Routine, Exercise, RoutineExercise, WorkoutSession, WorkoutSet ✅
- Timestamps on all entities (created_at, updated_at) ✅
- Prisma migrations (versioned and reversible) ✅

### ✅ Principle VI: MVP-Focused Development Without Over-Engineering

**Status**: COMPLIANT

- Building only MVP scope (no notifications, no AI, no offline) ✅
- Simple solutions preferred (React Context API over Redux) ✅
- No premature abstractions ✅
- Explicit out-of-scope features documented ✅

### ✅ Principle VII: Container-First Development and Deployment

**Status**: COMPLIANT

- Docker for all applications ✅
- Docker Compose for orchestration ✅
- PostgreSQL in container ✅
- Environment variables for configuration ✅

### 🔍 Technical Stack Compliance

**Status**: COMPLIANT

- Backend: NestJS + TypeScript + PostgreSQL + Prisma ✅
- Mobile: React Native + TypeScript ✅
- Admin: Next.js + React + Tailwind CSS ✅
- Shared: TypeScript types ✅
- Auth: JWT ✅
- Container: Docker ✅

### 📊 MVP Scope Compliance

**Status**: COMPLIANT

- Includes: Auth, profiles, routines, workout logging, history, basic progress, admin panel ✅
- Excludes: Notifications (Phase 2), AI (Phase 4), advanced charts, offline ✅

### ✅ Testing Policy Compliance

**Status**: COMPLIANT

- No tests in MVP (per constitution) ✅
- Manual testing and validation only ✅

**GATE RESULT**: ✅ **PASSED** - All principles compliant, no violations to justify

## Project Structure

### Documentation (this feature)

```text
specs/001-gymtracker-mvp/
├── plan.md              # This file (implementation plan)
├── spec.md              # Feature specification (completed)
├── research.md          # Phase 0 research findings
├── data-model.md        # Phase 1 database schema and entities
├── quickstart.md        # Phase 1 setup and run instructions
├── contracts/           # Phase 1 API contracts
│   ├── auth.md          # Authentication endpoints
│   ├── users.md         # User management endpoints
│   ├── routines.md      # Routine management endpoints
│   ├── exercises.md     # Exercise library endpoints
│   ├── workouts.md      # Workout logging endpoints
│   └── progress.md      # Progress tracking endpoints
├── checklists/          # Quality validation checklists
│   └── requirements.md  # Spec quality checklist (completed)
└── tasks.md             # Phase 2 implementation tasks (NOT created by this command)
```

### Source Code (repository root)

```text
/
├── backend/                          # NestJS API (Backend)
│   ├── src/
│   │   ├── main.ts                   # Application entry point
│   │   ├── app.module.ts             # Root module
│   │   ├── auth/                     # Authentication module
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── jwt.strategy.ts
│   │   │   └── dto/                  # Data Transfer Objects
│   │   ├── users/                    # User management module
│   │   │   ├── users.module.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   └── dto/
│   │   ├── routines/                 # Routine management module
│   │   │   ├── routines.module.ts
│   │   │   ├── routines.controller.ts
│   │   │   ├── routines.service.ts
│   │   │   └── dto/
│   │   ├── exercises/                # Exercise library module
│   │   │   ├── exercises.module.ts
│   │   │   ├── exercises.controller.ts
│   │   │   ├── exercises.service.ts
│   │   │   └── dto/
│   │   ├── workouts/                 # Workout logging module
│   │   │   ├── workouts.module.ts
│   │   │   ├── workouts.controller.ts
│   │   │   ├── workouts.service.ts
│   │   │   └── dto/
│   │   ├── progress/                 # Progress tracking module
│   │   │   ├── progress.module.ts
│   │   │   ├── progress.controller.ts
│   │   │   ├── progress.service.ts
│   │   │   └── dto/
│   │   ├── prisma/                   # Prisma service
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   └── common/                   # Shared utilities
│   │       ├── guards/               # Auth guards
│   │       ├── decorators/           # Custom decorators
│   │       └── filters/              # Exception filters
│   ├── prisma/
│   │   ├── schema.prisma             # Prisma schema definition
│   │   ├── migrations/               # Database migrations
│   │   └── seed.ts                   # Database seeding
│   ├── .env.example                  # Environment variables template
│   ├── Dockerfile                    # Docker image definition
│   ├── package.json                  # Dependencies
│   └── tsconfig.json                 # TypeScript config
│
├── mobile/                           # React Native App
│   ├── src/
│   │   ├── App.tsx                   # Root component
│   │   ├── navigation/               # Navigation configuration
│   │   │   ├── AppNavigator.tsx      # Main navigator
│   │   │   └── AuthNavigator.tsx     # Auth flow navigator
│   │   ├── screens/                  # Screen components
│   │   │   ├── auth/                 # Auth screens
│   │   │   │   ├── LoginScreen.tsx
│   │   │   │   ├── RegisterScreen.tsx
│   │   │   │   └── ForgotPasswordScreen.tsx
│   │   │   ├── profile/              # Profile screens
│   │   │   │   ├── ProfileScreen.tsx
│   │   │   │   └── EditProfileScreen.tsx
│   │   │   ├── routine/              # Routine screens
│   │   │   │   ├── DailyRoutineScreen.tsx
│   │   │   │   ├── WeeklyRoutineScreen.tsx
│   │   │   │   └── ExerciseDetailScreen.tsx
│   │   │   ├── workout/              # Workout screens
│   │   │   │   ├── WorkoutSessionScreen.tsx
│   │   │   │   └── LogSetScreen.tsx
│   │   │   └── progress/             # Progress screens
│   │   │       ├── HistoryScreen.tsx
│   │   │       ├── SessionDetailScreen.tsx
│   │   │       └── ProgressScreen.tsx
│   │   ├── components/               # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── ExerciseCard.tsx
│   │   │   └── SetLogCard.tsx
│   │   ├── context/                  # React Context (state management)
│   │   │   ├── AuthContext.tsx       # Authentication state
│   │   │   ├── WorkoutContext.tsx    # Active workout state
│   │   │   └── UserContext.tsx       # User profile state
│   │   ├── services/                 # API client
│   │   │   ├── api.ts                # Axios instance
│   │   │   ├── auth.service.ts       # Auth API calls
│   │   │   ├── users.service.ts      # User API calls
│   │   │   ├── routines.service.ts   # Routine API calls
│   │   │   ├── workouts.service.ts   # Workout API calls
│   │   │   └── progress.service.ts   # Progress API calls
│   │   ├── utils/                    # Helpers
│   │   │   ├── storage.ts            # AsyncStorage wrapper
│   │   │   └── validators.ts         # Input validation
│   │   └── types/                    # Type imports from packages
│   ├── android/                      # Android native code
│   ├── ios/                          # iOS native code
│   ├── package.json
│   └── tsconfig.json
│
├── admin/                            # Next.js Admin Panel
│   ├── app/                          # App Router (Next.js 14)
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Dashboard home
│   │   ├── login/
│   │   │   └── page.tsx              # Admin login
│   │   ├── users/                    # User management
│   │   │   ├── page.tsx              # Users list
│   │   │   └── [id]/
│   │   │       └── page.tsx          # User detail/edit
│   │   ├── exercises/                # Exercise management
│   │   │   ├── page.tsx              # Exercise list
│   │   │   ├── new/
│   │   │   │   └── page.tsx          # Create exercise
│   │   │   └── [id]/
│   │   │       └── page.tsx          # Edit exercise
│   │   └── routines/                 # Routine management
│   │       ├── page.tsx              # Routine list
│   │       ├── new/
│   │       │   └── page.tsx          # Create routine
│   │       └── [id]/
│   │           └── page.tsx          # Edit routine
│   ├── components/                   # React components
│   │   ├── ui/                       # UI primitives
│   │   ├── forms/                    # Form components
│   │   └── layouts/                  # Layout components
│   ├── lib/                          # Utilities
│   │   ├── api.ts                    # API client (Axios)
│   │   └── auth.ts                   # Auth helpers
│   ├── public/                       # Static assets
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── packages/                         # Shared packages
│   └── types/                        # Shared TypeScript types
│       ├── src/
│       │   ├── index.ts              # Main exports
│       │   ├── user.types.ts         # User types
│       │   ├── routine.types.ts      # Routine types
│       │   ├── exercise.types.ts     # Exercise types
│       │   ├── workout.types.ts      # Workout types
│       │   ├── auth.types.ts         # Auth types
│       │   └── api.types.ts          # API request/response types
│       ├── package.json
│       └── tsconfig.json
│
├── docker-compose.yml                # Docker orchestration
├── .env.example                      # Root environment template
├── .gitignore                        # Git ignore rules
├── pnpm-workspace.yaml               # pnpm workspace config
├── package.json                      # Root package.json
└── README.md                         # Project documentation
```

**Structure Decision**: Selected monorepo structure (similar to Option 3 but adapted for monorepo). This structure supports:
- Independent deployment of backend, mobile, and admin
- Shared TypeScript types via `/packages`
- Clear separation of concerns (API, mobile UI, admin UI)
- Docker containerization for backend and admin
- React Native standard structure for mobile

**Key Design Choices**:
1. **Backend follows NestJS module pattern**: Each domain (auth, users, routines, exercises, workouts, progress) is a self-contained module
2. **Mobile follows screen-based architecture**: Organized by user journey (auth → profile → routine → workout → progress)
3. **Admin follows Next.js App Router pattern**: File-system based routing with nested layouts
4. **Shared types in monorepo package**: Single source of truth for types, imported by all applications
5. **Prisma schema as data model source**: Database schema defined declaratively, types generated automatically

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

**No violations detected** - Constitution check passed all gates. No complexity justification required.

---

## Phase 0: Research & Technology Decisions

See [research.md](./research.md) for detailed research findings and technology decisions.

**Key Research Questions Resolved**:
1. ✅ ORM selection: Prisma vs TypeORM → **Prisma selected**
2. ✅ Mobile state management: Context API vs Redux → **Context API selected**
3. ✅ Package manager: npm vs pnpm vs yarn → **pnpm selected**
4. ✅ Validation: Zod vs class-validator → **class-validator selected**
5. ✅ Authentication: JWT implementation with NestJS
6. ✅ Monorepo workspace configuration with pnpm
7. ✅ Prisma best practices for NestJS integration
8. ✅ React Native navigation patterns
9. ✅ Next.js 14 App Router patterns for admin panel

---

## Phase 1: Data Model, Contracts & Setup

### Artifacts Generated:

1. **[data-model.md](./data-model.md)**: Complete database schema with Prisma schema definition, entity relationships, and data integrity rules

2. **[contracts/](./contracts/)**: API endpoint definitions
   - `auth.md`: Authentication endpoints (register, login, password reset)
   - `users.md`: User management endpoints (profile CRUD)
   - `routines.md`: Routine management endpoints (CRUD, assignment)
   - `exercises.md`: Exercise library endpoints (CRUD)
   - `workouts.md`: Workout logging endpoints (session management, set logging)
   - `progress.md`: Progress tracking endpoints (history, metrics, records)

3. **[quickstart.md](./quickstart.md)**: Development environment setup instructions, Docker Compose configuration, and local development workflow

---

## Next Steps

**Plan Complete**: This implementation plan has been generated with all design artifacts.

**Ready for Task Generation**: Run `/speckit.tasks` to generate actionable implementation tasks from this plan.

**Workflow**:
```bash
# 1. Review this plan and all generated artifacts
# 2. Make any necessary adjustments to design decisions
# 3. Generate tasks:
/speckit.tasks

# 4. Execute implementation (after tasks generated):
/speckit.implement
```

**Expected Timeline** (rough estimate for reference):
- Phase 1: Setup & Infrastructure (backend/mobile/admin scaffolding, Docker): 2-3 days
- Phase 2: Authentication & Users (P1): 2-3 days
- Phase 3: Routines & Exercises (P1-P2): 3-4 days
- Phase 4: Workout Logging (P1): 3-4 days
- Phase 5: Progress & History (P2): 2-3 days
- Phase 6: Admin Panel (P2-P3): 3-4 days
- **Total**: ~15-20 days for MVP

**Note**: Timeline is approximate and depends on development pace. Focus is on completing P1 user stories first for minimal viable product.
