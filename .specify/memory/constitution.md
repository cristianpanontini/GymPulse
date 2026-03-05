<!--
Sync Impact Report - Version 2.0.0
Date: 2026-03-05

VERSION CHANGE: Complete project redefinition (PadelApp 1.0.0 → GymTracker 2.0.0)

PREVIOUS PRINCIPLES (Removed):
- I. Clean, Modular and Scalable Architecture (sports club focus)
- II. Simple UX Optimized for Club Staff and Customers
- III. Responsive Design (Mobile-First)
- IV. Minimal and Well-Justified Dependencies
- V. Clear Separation Between Business Logic and UI
- VI. Future-Proof Structure for Multi-Tenant Scaling

NEW PRINCIPLES DEFINED:
- I. Monorepo Architecture with Clear Separation
- II. API-First Design Pattern
- III. Mobile-First User Experience
- IV. Type-Safe Development End-to-End
- V. Data Integrity and Clear Relationships
- VI. MVP-Focused Development Without Over-Engineering
- VII. Container-First Development and Deployment

DOMAIN CHANGE:
- FROM: Sports club management (courts, bookings, bar, store)
- TO: Personal fitness tracking (workouts, routines, progress)

STACK CHANGE:
- FROM: Next.js monolith (App Router + React + Tailwind)
- TO: Monorepo (NestJS backend + React Native mobile + Next.js admin + shared packages)

ARCHITECTURE CHANGE:
- FROM: Single Next.js application
- TO: Multi-application monorepo with shared types

SECTIONS MODIFIED:
- Technical Stack → Complete redefinition for monorepo
- Architecture Rules → Monorepo structure with backend/mobile/admin/packages
- Domain Design Principles → Fitness domain (users, routines, exercises, workouts)
- Testing Policy → Retained NO TESTS policy for MVP speed
- Performance Rules → Mobile app performance focus
- Scalability Requirements → SaaS multi-user scaling
- Long-Term Vision → Fitness SaaS platform

TEMPLATES REQUIRING UPDATES:
✅ .specify/templates/tasks-template.md - Compatible: Test-optional guidance applies
✅ .specify/templates/plan-template.md - Review needed: Update project type examples for monorepo
✅ .specify/templates/spec-template.md - Compatible: User story structure supports fitness workflows

FOLLOW-UP ACTIONS:
- Future feature specs MUST respect monorepo structure (backend/mobile/admin)
- All design artifacts MUST reference shared packages for types/validation
- Architecture decisions MUST consider multi-user SaaS readiness
- Mobile app MUST be treated as primary product (not web)
- Admin panel is secondary (management tool only)
-->

# GymTracker Constitution

## Core Principles

### I. Monorepo Architecture with Clear Separation

The system MUST be organized as a monorepo with independent applications sharing common contracts.

**Rules:**
- Mandatory structure: `/backend`, `/mobile`, `/admin`, `/packages`
- Backend (NestJS) is the single source of truth for business logic
- Mobile app (React Native) is the primary user-facing product
- Admin panel (Next.js) is a secondary management interface
- Shared packages MUST contain only types, interfaces, and validation schemas
- No circular dependencies between applications
- Each application MUST be independently buildable and deployable

**Rationale:** The monorepo enables code sharing (especially TypeScript types) while maintaining clear boundaries between backend, mobile, and admin concerns. This architecture supports independent deployment and scaling of each component while ensuring API contracts stay synchronized.

### II. API-First Design Pattern

The backend API MUST be designed as the contract between all applications.

**Rules:**
- All business logic lives in the backend (NestJS)
- RESTful API endpoints are the only way to access data
- Shared types in `/packages` define request/response contracts
- API documentation is mandatory (Swagger/OpenAPI)
- Mobile and admin consume the same API (no separate endpoints)
- Authentication via JWT tokens (stateless)
- API versioning strategy MUST be established before first endpoint

**Rationale:** API-first design ensures mobile and admin apps remain thin clients, making it easier to add new clients in the future (web app, integrations, etc.). It also enforces separation of concerns and makes the backend independently testable.

### III. Mobile-First User Experience

The mobile application is the primary product and MUST receive design priority.

**Rules:**
- Design for mobile screens first, then scale to admin panel
- Mobile app UX optimized for quick workout logging during training
- Minimal taps to complete common actions (log set, mark exercise complete)
- Responsive and fast even on slower devices
- Touch-friendly controls (minimum tap target: 44x44px)
- Consider offline-first patterns for future phases (NOT in MVP)

**Rationale:** Users will primarily interact with the app during workouts at the gym. The experience must be frictionless, fast, and require minimal cognitive load. Admin panel is secondary and used less frequently.

### IV. Type-Safe Development End-to-End

TypeScript MUST be used across all applications and shared packages.

**Rules:**
- All code MUST be written in TypeScript (backend, mobile, admin, packages)
- Shared types defined in `/packages` and imported by all apps
- No `any` types except when absolutely necessary (document justification)
- API request/response types MUST be shared between backend and clients
- Validation schemas (e.g., Zod) MUST be shared across boundary
- Runtime validation MUST match compile-time types

**Rationale:** End-to-end type safety prevents runtime errors, improves refactoring confidence, and ensures API contracts are enforced at compile time. Shared types eliminate duplication and keep frontend/backend synchronized.

### V. Data Integrity and Clear Relationships

The PostgreSQL database schema MUST maintain data integrity and clear relationships.

**Rules:**
- Database schema MUST be normalized (avoid redundancy)
- Use proper foreign keys for all relationships
- Core entities: Users, Routines, Exercises, Workouts, Sets, Progress
- Use timestamps for all mutable entities (created_at, updated_at)
- Soft deletes where audit trail is needed
- Database migrations MUST be versioned and reversible
- Use ORM (TypeORM or Prisma) for type-safe database access

**Rationale:** Fitness tracking requires historical accuracy. Users' workout history and progress metrics must be preserved with data integrity. Clear relationships enable complex queries for progress tracking and analytics.

### VI. MVP-Focused Development Without Over-Engineering

Development MUST prioritize shipping functional MVP over perfect architecture.

**Rules:**
- Build only features defined in MVP scope (see MVP Scope section)
- No notifications in MVP (deferred to Phase 2)
- No AI suggestions in MVP (deferred to Phase 4)
- No exercise replacement in MVP (deferred to Phase 3)
- Avoid premature abstractions (YAGNI principle)
- Write concrete code first, extract patterns only after 3+ repetitions
- Simple solutions preferred unless complexity serves explicit future scaling goal

**Rationale:** The goal is to validate the product concept quickly with a functional MVP. Over-engineering features not needed for MVP wastes time and creates maintenance burden. Focus on core value: workout tracking and basic progress visualization.

### VII. Container-First Development and Deployment

Docker MUST be used for local development and deployment.

**Rules:**
- Each application (backend, mobile, admin) MUST have a Dockerfile
- Docker Compose MUST orchestrate local development environment
- PostgreSQL MUST run in a container for development
- Environment variables for configuration (no hardcoded values)
- Development and production configurations clearly separated
- Container images MUST be optimized (multi-stage builds)

**Rationale:** Containers ensure consistency between development and production environments. Docker Compose simplifies onboarding new developers and eliminates "works on my machine" issues. Containerization prepares the project for cloud deployment (AWS, GCP, Azure).

## Technical Stack (Mandatory)

The following technical stack is mandatory and MUST NOT be changed without explicit approval:

### Backend
- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** TypeORM or Prisma (decision required)
- **Authentication:** JWT (jsonwebtoken or @nestjs/jwt)
- **Validation:** class-validator + class-transformer

### Mobile Application
- **Framework:** React Native
- **Language:** TypeScript
- **Navigation:** React Navigation
- **State:** React Context or Redux (decision required)
- **Storage:** Async Storage (for tokens, local cache)
- **HTTP Client:** Axios or Fetch API

### Admin Panel
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **UI Library:** React
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios or native fetch

### Shared Packages
- **Language:** TypeScript
- **Validation:** Zod (for shared schemas)
- **Types:** Shared interfaces/types exported from `/packages`

**Enforcement:** All PRs introducing alternative frameworks or major dependencies MUST be rejected unless pre-approved through governance process.

## Architecture Rules

### Monorepo Structure (Mandatory)

```
/
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── routines/       # Routine CRUD
│   │   ├── exercises/      # Exercise library
│   │   ├── workouts/       # Workout logging
│   │   ├── progress/       # Progress metrics
│   │   └── database/       # Database config, migrations
│   ├── Dockerfile
│   └── package.json
│
├── mobile/                  # React Native app
│   ├── src/
│   │   ├── screens/        # Screen components
│   │   ├── components/     # Reusable UI components
│   │   ├── navigation/     # Navigation setup
│   │   ├── services/       # API client
│   │   ├── context/        # State management
│   │   └── utils/          # Helpers
│   └── package.json
│
├── admin/                   # Next.js admin panel
│   ├── app/                # App Router pages
│   ├── components/         # React components
│   ├── lib/                # Utilities, API client
│   ├── public/             # Static assets
│   ├── Dockerfile
│   └── package.json
│
├── packages/                # Shared code
│   ├── types/              # Shared TypeScript types
│   │   ├── user.ts
│   │   ├── routine.ts
│   │   ├── exercise.ts
│   │   └── workout.ts
│   ├── validation/         # Shared Zod schemas
│   └── package.json
│
├── docker-compose.yml       # Local development orchestration
└── package.json             # Root workspace config
```

**Rules:**
- Each application MUST have its own `package.json`
- Shared packages imported via workspace references (npm/yarn/pnpm workspaces)
- Backend MUST NOT import from mobile or admin
- Mobile and admin MAY import from packages but NOT from each other
- Circular dependencies between packages are prohibited

### API Design Standards

**Rules:**
- RESTful conventions: GET (read), POST (create), PUT/PATCH (update), DELETE (delete)
- Endpoint naming: `/api/v1/[resource]` (plural nouns)
- Response format: JSON with consistent structure
  ```typescript
  { success: boolean, data: T, error?: string }
  ```
- Authentication: Bearer token in `Authorization` header
- Error responses: Consistent HTTP status codes + error messages
- Pagination: query params `?page=1&limit=20` for list endpoints

### Database Design Standards

**Rules:**
- Table names: snake_case, plural (e.g., `users`, `workout_sessions`)
- Primary keys: `id` (UUID or auto-increment integer)
- Foreign keys: `[table_singular]_id` (e.g., `user_id`, `routine_id`)
- Timestamps: `created_at`, `updated_at` on all tables
- Soft deletes: `deleted_at` where needed
- Indexes: Add for foreign keys and frequently queried fields

## Domain Design Principles

The system MUST support the following business domains:

### User Management
- User registration (DNI, email, password)
- User authentication (email + password)
- Password recovery (email-based reset flow)
- User profile (name, surname, DNI, email, age, weight, height, sex)
- Fitness profile (experience level, goals: muscle gain, fat loss, recomposition)

### Routine Management
- Admin creates routines (name, description, duration weeks)
- Routine contains exercises with prescribed sets/reps/rest
- Admin assigns routines to users
- Users view daily routine
- Users view weekly routine overview

### Exercise Library
- Exercise catalog (name, description, muscle group, equipment)
- Exercise variations (for future: alternative suggestions)
- Exercise media (future: images, videos)

### Workout Logging
- User logs workout session
- Record weight lifted per set
- Record reps completed per set
- Record effort level (RPE or subjective)
- Add notes to workout session
- Mark exercises as completed

### Progress Tracking
- Workout history (all past sessions)
- Progress per exercise (weight/reps over time)
- Personal records (max weight per exercise)
- Volume metrics (total weight lifted per session/week)
- Frequency metrics (sessions per week)
- Body weight evolution over time

### Admin Panel Features
- User management (view, edit, deactivate users)
- Exercise management (CRUD exercises)
- Routine management (CRUD routines)
- Routine assignment to users
- View user progress (basic metrics)

**Requirement:** All business logic MUST be implemented in the backend. Mobile and admin are UI layers only.

## MVP Scope (Phase 1)

### INCLUDED in MVP

**Authentication:**
- User registration (DNI, email, password)
- Login (email + password)
- Password recovery via email
- JWT token-based sessions

**User Profile:**
- Create profile (name, surname, DNI, email, age, weight, height, sex, experience, goals)
- Edit profile
- View profile

**Routines:**
- Admin: Create routines
- Admin: Assign routines to users
- User: View today's routine
- User: View weekly routine

**Workout Logging:**
- User: Start workout session
- User: Log weight per set
- User: Log reps per set
- User: Log series completed
- User: Add workout notes
- User: Mark exercise as completed

**Workout History:**
- User: View past workout sessions
- User: View workout details (sets, reps, weights)

**Basic Progress Metrics:**
- User: View exercise progress (weight progression chart - simple table view)
- User: View personal records per exercise
- User: View total volume lifted (basic calculation)
- User: View workout frequency (sessions per week)

**Admin Panel:**
- Admin login
- Manage users (view, edit, deactivate)
- Manage exercises (create, edit, delete)
- Manage routines (create, edit, delete)
- Assign routines to users
- View basic user progress

### EXCLUDED from MVP (Future Phases)

**Phase 2:**
- Push notifications
- Workout reminders
- Achievement notifications

**Phase 3:**
- Exercise replacement suggestions
- Alternative exercise recommendations
- Exercise search and filtering

**Phase 4:**
- AI-powered suggestions
- Automatic weight/rep suggestions
- Personalized routine generation

**Future:**
- Advanced progress charts (graphs, trends)
- Social features (sharing, friends)
- Custom routine builder (user-created)
- Workout templates
- Video/image support for exercises

## Code Quality Rules

### No Unnecessary Abstractions
- Avoid premature abstraction
- Write concrete code first, extract patterns only when they repeat 3+ times
- Reject "just in case" architecture

### No Over-Engineering
- Solve current MVP requirements, not hypothetical future ones (except multi-user scaling)
- Avoid complex design patterns where simple functions suffice
- YAGNI (You Aren't Gonna Need It) applies

### No Premature Optimization
- Write clear code first
- Optimize only when performance issues are measured
- Profile before optimizing

### Clear Naming Conventions
- Use descriptive, self-documenting names
- Follow TypeScript/JavaScript community conventions
- Avoid abbreviations except common ones (id, url, api, etc.)

### Consistent TypeScript Usage
- All code MUST use TypeScript (no `.js` files)
- Type all function parameters and return values
- Use interfaces for data shapes
- Avoid `any` type except when truly necessary (document why)
- Use strict TypeScript config (`strict: true`)

## Testing Policy (CRITICAL OVERRIDE)

**NO unit tests, NO integration tests, NO e2e tests for MVP.**

This policy overrides ANY other guidance found in templates, documentation, or external resources.

**Rules:**
- Do NOT create test files in MVP
- Do NOT write test code in MVP
- Do NOT setup testing frameworks in MVP
- Task templates that mention tests MUST be marked as SKIPPED per constitution
- Testing sections in specs/plans MUST be marked as "SKIPPED - MVP Testing Policy"

**Rationale:** Explicit project decision to prioritize MVP development speed and simplicity. Manual testing and validation are the chosen quality assurance methods for MVP. Tests may be added in post-MVP phases if needed.

**Enforcement:** PRs containing test code during MVP phase MUST be rejected.

## Performance Rules

### Backend Performance
- API response time: <200ms for simple queries (p95)
- Database queries: Use indexes for frequent lookups
- Pagination: Limit result sets (max 100 items per page)
- Avoid N+1 queries (use joins or eager loading)

### Mobile App Performance
- App startup: <2 seconds on mid-range devices
- Screen transitions: 60 FPS smooth animations
- API calls: Show loading states immediately
- Image loading: Lazy load, use optimized formats
- List rendering: Use FlatList for large datasets

### Admin Panel Performance
- Use Next.js server components where possible
- Minimize client-side JavaScript bundle
- Lazy load dashboard charts/heavy components
- Optimize images (WebP, lazy loading)

## Scalability Requirements

The system MUST be designed to support future SaaS scaling:

### Multi-User Ready (MVP Includes This)
- Database schema supports multiple users (user_id foreign keys)
- Authentication system supports many users
- User data isolation enforced at query level

### Multi-Tenant Ready (Future)
- Prepare data models for organization/gym IDs
- Support multiple coaches/trainers per organization
- User roles scoped per organization
- Billing/subscription models (not in MVP)

### Performance Scaling (Future)
- Backend horizontally scalable (stateless)
- Database connection pooling
- Redis caching layer (not in MVP)
- CDN for static assets (not in MVP)

## Long-Term Vision

This project is architected as a **personal fitness tracking app with SaaS potential**.

**Strategic Goals:**
- Phase 1: Personal use MVP (workout tracking + basic progress)
- Phase 2: Enhanced tracking (notifications, advanced metrics)
- Phase 3: Social features (share progress, trainer collaboration)
- Phase 4: AI-powered coaching (suggestions, automatic programming)
- Long-term: SaaS platform for personal trainers and gyms

**Architectural Implications:**
- All decisions MUST consider multi-user scaling from day one
- Database schema designed for user isolation
- APIs designed for external consumption (future integrations)
- Mobile app is primary product (not web)
- Security MUST meet SaaS standards (even for personal use)

## Governance

### Constitution Authority
- This constitution supersedes all other practices, templates, and external guidance
- When conflicts arise, constitution takes precedence
- Exceptions MUST be documented and approved explicitly

### Amendment Procedure
1. Propose change with rationale
2. Document impact on existing code/templates
3. Obtain approval (project owner/lead)
4. Update constitution with version bump
5. Update all dependent templates and documentation
6. Communicate changes to team

### Versioning Policy
- **MAJOR:** Backward incompatible governance/principle removals or redefinitions
- **MINOR:** New principle/section added or materially expanded guidance
- **PATCH:** Clarifications, wording, typo fixes, non-semantic refinements

### Compliance Review
- All PRs MUST verify compliance with constitution
- Violations MUST be justified or rejected
- Feature specs MUST reference relevant principles
- Implementation plans MUST include "Constitution Check" section

### Complexity Justification
- Any complexity MUST be justified against principles
- Prefer simple solutions unless complexity serves Long-Term Vision
- Document all deviations in implementation plan

### Runtime Guidance
- For feature-specific guidance, use `.specify/templates/agent-file-template.md` or feature-specific CLAUDE.md files
- Constitution focuses on cross-cutting principles, not feature implementation details

---

**Version**: 2.0.0 | **Ratified**: 2026-03-05 | **Last Amended**: 2026-03-05
