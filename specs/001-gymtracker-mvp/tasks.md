# Tasks: GymTracker MVP - Fitness Tracking Application

**Input**: Design documents from `/specs/001-gymtracker-mvp/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Per constitution NO TESTS policy - testing tasks are SKIPPED for MVP

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Monorepo structure:
- **Backend**: `backend/src/`, `backend/prisma/`
- **Mobile**: `mobile/src/`
- **Admin**: `admin/app/`, `admin/components/`
- **Shared**: `packages/types/src/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and monorepo structure

- [X] T001 Initialize root package.json with pnpm workspace configuration at root level
- [X] T002 Create pnpm-workspace.yaml defining workspace packages (backend, mobile, admin, packages/*)
- [X] T003 [P] Create backend directory structure with src/, prisma/, and package.json
- [X] T004 [P] Create mobile directory structure with src/, android/, ios/, and package.json
- [X] T005 [P] Create admin directory structure with app/, components/, lib/, and package.json
- [X] T006 [P] Create packages/types directory with src/ and package.json
- [X] T007 [P] Initialize NestJS project in backend/ with @nestjs/cli
- [X] T008 [P] Initialize React Native project in mobile/ with react-native CLI
- [X] T009 [P] Initialize Next.js 14 project in admin/ with create-next-app
- [X] T010 [P] Install backend dependencies (NestJS, Prisma, passport-jwt, bcrypt, class-validator)
- [X] T011 [P] Install mobile dependencies (React Navigation, Axios, AsyncStorage)
- [X] T012 [P] Install admin dependencies (Tailwind CSS, Axios)
- [X] T013 Create .gitignore at root covering node_modules, .env, build artifacts
- [X] T014 Create .env.example files for backend and admin with documented variables
- [X] T015 Create docker-compose.yml with postgres, backend, and admin services
- [X] T016 Create backend/Dockerfile for NestJS API
- [X] T017 Create admin/Dockerfile for Next.js admin panel
- [X] T018 [P] Configure ESLint and Prettier at root for all workspaces
- [X] T019 [P] Setup TypeScript config (tsconfig.json) for each workspace

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T020 Create Prisma schema in backend/prisma/schema.prisma with all 6 entities (User, Routine, Exercise, RoutineExercise, WorkoutSession, WorkoutSet)
- [X] T021 Generate initial Prisma migration with `prisma migrate dev --name init` ⚠️ MANUAL
- [X] T022 Create PrismaService in backend/src/prisma/prisma.service.ts as global NestJS module
- [X] T023 Create PrismaModule in backend/src/prisma/prisma.module.ts exporting PrismaService
- [X] T024 Create shared types in packages/types/src/user.types.ts for User entity
- [X] T025 [P] Create shared types in packages/types/src/routine.types.ts for Routine entity
- [X] T026 [P] Create shared types in packages/types/src/exercise.types.ts for Exercise entity
- [X] T027 [P] Create shared types in packages/types/src/workout.types.ts for Workout entities
- [X] T028 [P] Create shared types in packages/types/src/auth.types.ts for Auth DTOs
- [X] T029 [P] Create shared types in packages/types/src/api.types.ts for API responses
- [X] T030 Create index.ts in packages/types/src/ exporting all types
- [X] T031 Build packages/types with TypeScript compiler ⚠️ MANUAL
- [X] T032 Create database seed script in backend/prisma/seed.ts for exercises and admin user
- [X] T033 Run seed script to populate initial exercise library (50-100 exercises) ⚠️ MANUAL
- [X] T034 Create API response wrapper utility in backend/src/common/utils/response.util.ts
- [X] T035 [P] Create global exception filter in backend/src/common/filters/http-exception.filter.ts
- [X] T036 [P] Create validation pipe configuration in backend/src/main.ts
- [X] T037 Configure CORS in backend/src/main.ts for mobile and admin origins
- [X] T038 Create JWT strategy in backend/src/auth/jwt.strategy.ts
- [X] T039 Create JWT auth guard in backend/src/common/guards/jwt-auth.guard.ts
- [X] T040 [P] Create admin guard in backend/src/common/guards/admin.guard.ts
- [X] T041 [P] Create @CurrentUser decorator in backend/src/common/decorators/current-user.decorator.ts
- [X] T042 Configure Axios instance in mobile/src/services/api.ts with base URL and interceptors
- [X] T043 [P] Configure Axios instance in admin/lib/api.ts with base URL and interceptors
- [X] T044 Create AsyncStorage wrapper utility in mobile/src/utils/storage.ts
- [X] T045 Setup Tailwind CSS configuration in admin/tailwind.config.js

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Registration and Profile Setup (Priority: P1) 🎯 MVP

**Goal**: Users can register, login, and manage their fitness profile

**Independent Test**: User completes registration → logs in → views profile → updates weight/goals → changes reflected immediately

### Implementation for User Story 1

- [X] T046 [P] [US1] Create AuthModule in backend/src/auth/auth.module.ts
- [X] T047 [P] [US1] Create UsersModule in backend/src/users/users.module.ts
- [X] T048 [P] [US1] Create RegisterDto in backend/src/auth/dto/register.dto.ts with validation
- [X] T049 [P] [US1] Create LoginDto in backend/src/auth/dto/login.dto.ts with validation
- [X] T050 [P] [US1] Create UpdateProfileDto in backend/src/users/dto/update-profile.dto.ts with validation
- [X] T051 [US1] Implement AuthService in backend/src/auth/auth.service.ts with register, login, hashPassword methods
- [X] T052 [US1] Implement UsersService in backend/src/users/users.service.ts with findById, findByEmail, updateProfile methods
- [X] T053 [P] [US1] Implement AuthController in backend/src/auth/auth.controller.ts with POST /register, POST /login, POST /forgot-password, POST /reset-password, GET /me
- [X] T054 [P] [US1] Implement UsersController in backend/src/users/users.controller.ts with GET /profile, PUT /profile
- [X] T055 [P] [US1] Create AuthContext in mobile/src/context/AuthContext.tsx with login, logout, register state
- [X] T056 [P] [US1] Create UserContext in mobile/src/context/UserContext.tsx with user profile state
- [X] T057 [P] [US1] Create auth service in mobile/src/services/auth.service.ts calling API endpoints
- [X] T058 [P] [US1] Create users service in mobile/src/services/users.service.ts calling API endpoints
- [X] T059 [P] [US1] Create LoginScreen in mobile/src/screens/auth/LoginScreen.tsx with form
- [X] T060 [P] [US1] Create RegisterScreen in mobile/src/screens/auth/RegisterScreen.tsx with form
- [X] T061 [P] [US1] Create ForgotPasswordScreen in mobile/src/screens/auth/ForgotPasswordScreen.tsx
- [X] T062 [P] [US1] Create ProfileScreen in mobile/src/screens/profile/ProfileScreen.tsx displaying user data
- [X] T063 [P] [US1] Create EditProfileScreen in mobile/src/screens/profile/EditProfileScreen.tsx with form
- [X] T064 [P] [US1] Create AuthNavigator in mobile/src/navigation/AuthNavigator.tsx for auth flow
- [X] T065 [P] [US1] Create reusable Button component in mobile/src/components/Button.tsx
- [X] T066 [P] [US1] Create reusable Input component in mobile/src/components/Input.tsx
- [X] T067 [US1] Setup AppNavigator in mobile/src/navigation/AppNavigator.tsx switching between auth and main flows
- [X] T068 [US1] Implement token storage/retrieval in mobile using AsyncStorage
- [X] T069 [US1] Add auto-login on app startup if token exists in mobile/src/App.tsx
- [X] T070 [US1] Add email validation utility in mobile/src/utils/validators.ts

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - View Daily and Weekly Routine (Priority: P1)

**Goal**: Users can see their assigned workout routine and today's exercises

**Independent Test**: Admin assigns routine to user → User opens app → Sees today's exercises with sets/reps → Can view full weekly schedule

### Implementation for User Story 2

- [ ] T071 [P] [US2] Create RoutinesModule in backend/src/routines/routines.module.ts
- [ ] T072 [P] [US2] Create RoutinesService in backend/src/routines/routines.service.ts with getMyRoutine, getTodaysExercises methods
- [ ] T073 [US2] Implement RoutinesController in backend/src/routines/routines.controller.ts with GET /my-routine, GET /my-routine/today
- [ ] T074 [P] [US2] Create routines service in mobile/src/services/routines.service.ts calling API endpoints
- [ ] T075 [P] [US2] Create DailyRoutineScreen in mobile/src/screens/routine/DailyRoutineScreen.tsx showing today's exercises
- [ ] T076 [P] [US2] Create WeeklyRoutineScreen in mobile/src/screens/routine/WeeklyRoutineScreen.tsx showing 7-day schedule
- [ ] T077 [P] [US2] Create ExerciseDetailScreen in mobile/src/screens/routine/ExerciseDetailScreen.tsx showing exercise description
- [ ] T078 [P] [US2] Create ExerciseCard component in mobile/src/components/ExerciseCard.tsx for exercise list items
- [ ] T079 [US2] Add navigation from DailyRoutineScreen to ExerciseDetailScreen in mobile
- [ ] T080 [US2] Add tab navigation in mobile with Daily Routine as home tab
- [ ] T081 [US2] Handle "no routine assigned" state in DailyRoutineScreen with helpful message

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Log Workout Session (Priority: P1)

**Goal**: Users can record their workout data during training

**Independent Test**: User starts workout → Logs weight/reps for multiple sets → Marks exercises complete → Finishes session → Data saved in history

### Implementation for User Story 3

- [ ] T082 [P] [US3] Create WorkoutsModule in backend/src/workouts/workouts.module.ts
- [ ] T083 [P] [US3] Create StartSessionDto in backend/src/workouts/dto/start-session.dto.ts
- [ ] T084 [P] [US3] Create LogSetDto in backend/src/workouts/dto/log-set.dto.ts with validation
- [ ] T085 [P] [US3] Create UpdateSessionDto in backend/src/workouts/dto/update-session.dto.ts
- [ ] T086 [US3] Implement WorkoutsService in backend/src/workouts/workouts.service.ts with startSession, logSet, updateSession, getActiveSession methods
- [ ] T087 [US3] Implement WorkoutsController in backend/src/workouts/workouts.controller.ts with POST /sessions, GET /sessions/active, PUT /sessions/:id, POST /sessions/:id/sets
- [ ] T088 [P] [US3] Create WorkoutContext in mobile/src/context/WorkoutContext.tsx managing active session state
- [ ] T089 [P] [US3] Create workouts service in mobile/src/services/workouts.service.ts calling API endpoints
- [ ] T090 [P] [US3] Create WorkoutSessionScreen in mobile/src/screens/workout/WorkoutSessionScreen.tsx managing workout flow
- [ ] T091 [P] [US3] Create LogSetScreen in mobile/src/screens/workout/LogSetScreen.tsx for weight/reps input
- [ ] T092 [P] [US3] Create SetLogCard component in mobile/src/components/SetLogCard.tsx showing logged sets
- [ ] T093 [US3] Implement "Start Workout" button in DailyRoutineScreen navigating to WorkoutSessionScreen
- [ ] T094 [US3] Implement set logging form in LogSetScreen with weight and reps inputs
- [ ] T095 [US3] Add exercise completion checkbox in WorkoutSessionScreen
- [ ] T096 [US3] Add session notes input in WorkoutSessionScreen
- [ ] T097 [US3] Add "Finish Workout" button completing session in WorkoutSessionScreen
- [ ] T098 [US3] Implement auto-save for workout progress in WorkoutContext
- [ ] T099 [US3] Add session resume functionality if user exits mid-workout
- [ ] T100 [US3] Add validation for weight/reps inputs (weight >= 0, reps >= 1)

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently - MINIMAL VIABLE PRODUCT COMPLETE

---

## Phase 6: User Story 4 - View Workout History and Basic Progress (Priority: P2)

**Goal**: Users can see past workouts and track progress over time

**Independent Test**: User navigates to history → Sees list of past sessions → Taps session → Views details → Selects exercise → Views weight progression table → Sees personal record

### Implementation for User Story 4

- [ ] T101 [P] [US4] Create ProgressModule in backend/src/progress/progress.module.ts
- [ ] T102 [US4] Implement WorkoutsService methods: getSessions, getSessionById in backend/src/workouts/workouts.service.ts
- [ ] T103 [US4] Implement ProgressService in backend/src/progress/progress.service.ts with getExerciseHistory, getPersonalRecords, getSummary methods
- [ ] T104 [P] [US4] Implement WorkoutsController methods: GET /sessions, GET /sessions/:id in backend/src/workouts/workouts.controller.ts
- [ ] T105 [P] [US4] Implement ProgressController in backend/src/progress/progress.controller.ts with GET /exercises/:id/history, GET /exercises/:id/records, GET /summary
- [ ] T106 [P] [US4] Create progress service in mobile/src/services/progress.service.ts calling API endpoints
- [ ] T107 [P] [US4] Create HistoryScreen in mobile/src/screens/progress/HistoryScreen.tsx listing past sessions
- [ ] T108 [P] [US4] Create SessionDetailScreen in mobile/src/screens/progress/SessionDetailScreen.tsx showing session breakdown
- [ ] T109 [P] [US4] Create ProgressScreen in mobile/src/screens/progress/ProgressScreen.tsx with exercise selection
- [ ] T110 [US4] Add navigation from HistoryScreen to SessionDetailScreen
- [ ] T111 [US4] Add navigation from ProgressScreen to exercise history view
- [ ] T112 [US4] Implement exercise weight progression table view in ProgressScreen
- [ ] T113 [US4] Add personal record highlighting in progression table
- [ ] T114 [US4] Add weekly summary metrics (total volume, frequency) in ProgressScreen
- [ ] T115 [US4] Add Progress tab in main mobile navigation

**Checkpoint**: User Stories 1-4 complete and independently functional

---

## Phase 7: User Story 5 - Admin Creates and Assigns Routines (Priority: P2)

**Goal**: Admins can create workout routines and assign them to users

**Independent Test**: Admin logs in → Creates routine → Adds exercises with sets/reps → Saves routine → Assigns to user → User sees routine in mobile app

### Implementation for User Story 5

- [ ] T116 [P] [US5] Create admin login page in admin/app/login/page.tsx
- [ ] T117 [P] [US5] Create admin layout in admin/app/layout.tsx with sidebar navigation
- [ ] T118 [P] [US5] Create auth utilities in admin/lib/auth.ts for token management
- [ ] T119 [P] [US5] Implement admin auth service in admin/lib/api.ts
- [ ] T120 [US5] Implement RoutinesService admin methods: create, update, delete, getAll, getById, addExercise, removeExercise, assignToUser in backend/src/routines/routines.service.ts
- [ ] T121 [P] [US5] Create CreateRoutineDto in backend/src/routines/dto/create-routine.dto.ts
- [ ] T122 [P] [US5] Create AddExerciseDto in backend/src/routines/dto/add-exercise.dto.ts
- [ ] T123 [P] [US5] Create UpdateRoutineDto in backend/src/routines/dto/update-routine.dto.ts
- [ ] T124 [US5] Implement RoutinesController admin endpoints: POST /, GET /, GET /:id, PUT /:id, DELETE /:id, POST /:id/exercises, DELETE /:id/exercises/:exerciseId, POST /:id/assign in backend/src/routines/routines.controller.ts
- [ ] T125 [P] [US5] Create routines list page in admin/app/routines/page.tsx
- [ ] T126 [P] [US5] Create routine creation page in admin/app/routines/new/page.tsx
- [ ] T127 [P] [US5] Create routine edit page in admin/app/routines/[id]/page.tsx
- [ ] T128 [P] [US5] Create routine form component in admin/components/forms/RoutineForm.tsx
- [ ] T129 [P] [US5] Create exercise selector component in admin/components/forms/ExerciseSelector.tsx
- [ ] T130 [US5] Add routine assignment interface in admin routine edit page
- [ ] T131 [US5] Implement exercise addition to routine with sets/reps/rest configuration
- [ ] T132 [US5] Add day-of-week and order configuration for exercises
- [ ] T133 [US5] Add routine deletion with safety check (no workout history)

**Checkpoint**: User Stories 1-5 complete - Admin can manage routines

---

## Phase 8: User Story 6 - Admin Manages Exercise Library (Priority: P3)

**Goal**: Admins can add new exercises to the library

**Independent Test**: Admin creates exercise → Fills name/description/muscle group → Saves → Exercise appears in library → Can be added to routines

### Implementation for User Story 6

- [ ] T134 [P] [US6] Create ExercisesModule in backend/src/exercises/exercises.module.ts
- [ ] T135 [P] [US6] Create CreateExerciseDto in backend/src/exercises/dto/create-exercise.dto.ts
- [ ] T136 [P] [US6] Create UpdateExerciseDto in backend/src/exercises/dto/update-exercise.dto.ts
- [ ] T137 [US6] Implement ExercisesService in backend/src/exercises/exercises.service.ts with create, update, delete, getAll, getById methods
- [ ] T138 [US6] Implement ExercisesController in backend/src/exercises/exercises.controller.ts with POST /, GET /, GET /:id, PUT /:id, DELETE /:id
- [ ] T139 [P] [US6] Create exercises list page in admin/app/exercises/page.tsx
- [ ] T140 [P] [US6] Create exercise creation page in admin/app/exercises/new/page.tsx
- [ ] T141 [P] [US6] Create exercise edit page in admin/app/exercises/[id]/page.tsx
- [ ] T142 [P] [US6] Create exercise form component in admin/components/forms/ExerciseForm.tsx
- [ ] T143 [US6] Add exercise search/filter by muscle group in exercises list page
- [ ] T144 [US6] Add exercise deletion with safety check (not used in routines)

**Checkpoint**: User Stories 1-6 complete - Admin can manage exercise library

---

## Phase 9: User Story 7 - Admin Manages Users (Priority: P3)

**Goal**: Admins can view user list, edit user information, and deactivate accounts

**Independent Test**: Admin views users → Selects user → Views profile and workout history → Edits user info → Deactivates user → User cannot login

### Implementation for User Story 7

- [ ] T145 [US7] Implement UsersService admin methods: getAllUsers, getUserById, updateUser, deactivateUser in backend/src/users/users.service.ts
- [ ] T146 [P] [US7] Create GetUsersQueryDto in backend/src/users/dto/get-users-query.dto.ts for pagination/filters
- [ ] T147 [P] [US7] Create UpdateUserDto in backend/src/users/dto/update-user.dto.ts (admin version)
- [ ] T148 [US7] Implement UsersController admin endpoints: GET /, GET /:id, PUT /:id in backend/src/users/users.controller.ts with admin guard
- [ ] T149 [P] [US7] Create users list page in admin/app/users/page.tsx with pagination
- [ ] T150 [P] [US7] Create user detail/edit page in admin/app/users/[id]/page.tsx
- [ ] T151 [P] [US7] Create user form component in admin/components/forms/UserForm.tsx
- [ ] T152 [US7] Add user workout history summary in user detail page
- [ ] T153 [US7] Add user deactivation toggle in user edit page
- [ ] T154 [US7] Add user filter by role and status in users list page

**Checkpoint**: All user stories (1-7) complete and independently functional

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T155 [P] Create README.md at root with project overview and setup instructions
- [ ] T156 [P] Document environment variables in README.md and .env.example files
- [ ] T157 [P] Add error handling middleware in backend for common errors
- [ ] T158 [P] Add request logging middleware in backend
- [ ] T159 [P] Add loading states to all async operations in mobile app
- [ ] T160 [P] Add error toast/alert component in mobile for API errors
- [ ] T161 [P] Add loading spinners in admin panel for async operations
- [ ] T162 [P] Add error notifications in admin panel
- [ ] T163 [P] Optimize mobile images and assets
- [ ] T164 [P] Add proper TypeScript types throughout (remove any types)
- [ ] T165 [P] Add JSDoc comments to complex functions
- [ ] T166 Verify all API endpoints follow consistent response format
- [ ] T167 Verify all forms have proper validation messages
- [ ] T168 Run through quickstart.md validation manually
- [ ] T169 Test mobile app on both iOS and Android
- [ ] T170 Test admin panel in different browsers
- [ ] T171 Verify Docker Compose setup works end-to-end
- [ ] T172 Test password reset email flow
- [ ] T173 Verify JWT token expiration and refresh behavior
- [ ] T174 Test concurrent workout sessions constraint
- [ ] T175 Test exercise deletion safety checks

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-9)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 10)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - Independent (routine display only)
- **User Story 3 (P1)**: Can start after Foundational (Phase 2) - Recommended after US1 & US2 for better UX
- **User Story 4 (P2)**: Depends on US3 (needs workout data to display)
- **User Story 5 (P2)**: Can start after Foundational (Phase 2) - Independent (admin creates routines)
- **User Story 6 (P3)**: Can start after Foundational (Phase 2) - Independent (admin manages exercises)
- **User Story 7 (P3)**: Can start after Foundational (Phase 2) - Independent (admin manages users)

### Within Each User Story

- DTOs and types before services
- Services before controllers
- Controllers before UI components
- UI components before navigation integration
- Core implementation before edge cases

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, US1, US2, US5, US6, US7 can start in parallel (different domains)
- Within each story, tasks marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all DTOs for User Story 1 together:
Task: "T048 [P] [US1] Create RegisterDto in backend/src/auth/dto/register.dto.ts"
Task: "T049 [P] [US1] Create LoginDto in backend/src/auth/dto/login.dto.ts"
Task: "T050 [P] [US1] Create UpdateProfileDto in backend/src/users/dto/update-profile.dto.ts"

# Launch all mobile screens for User Story 1 together:
Task: "T059 [P] [US1] Create LoginScreen in mobile/src/screens/auth/LoginScreen.tsx"
Task: "T060 [P] [US1] Create RegisterScreen in mobile/src/screens/auth/RegisterScreen.tsx"
Task: "T061 [P] [US1] Create ForgotPasswordScreen in mobile/src/screens/auth/ForgotPasswordScreen.tsx"
Task: "T062 [P] [US1] Create ProfileScreen in mobile/src/screens/profile/ProfileScreen.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1-3 Only)

This delivers the absolute minimum viable product:

1. Complete Phase 1: Setup (T001-T019)
2. Complete Phase 2: Foundational (T020-T045) - **CRITICAL**
3. Complete Phase 3: User Story 1 - Auth & Profile (T046-T070)
4. Complete Phase 4: User Story 2 - View Routines (T071-T081)
5. Complete Phase 5: User Story 3 - Log Workouts (T082-T100)
6. **STOP and VALIDATE**: You now have a working fitness app!

At this point:
- ✅ Users can register and login
- ✅ Users can view their routine
- ✅ Users can log workouts
- ✅ Data is persisted
- ⏸️ No history view yet (must use Prisma Studio to see data)
- ⏸️ Admin must use database directly to create routines

**This is the MINIMUM VIABLE PRODUCT** - 100 tasks total

### Incremental Delivery (Add User Stories)

After MVP validation:

7. Add Phase 6: User Story 4 - Progress Tracking (T101-T115)
   - Now users can see their workout history and progress!
8. Add Phase 7: User Story 5 - Admin Routines (T116-T133)
   - Now admin has proper UI to manage routines!
9. Add Phase 8: User Story 6 - Admin Exercises (T134-T144)
   - Admin can add new exercises!
10. Add Phase 9: User Story 7 - Admin Users (T145-T154)
    - Full admin panel complete!
11. Add Phase 10: Polish (T155-T175)
    - Production-ready refinements

### Parallel Team Strategy

With multiple developers:

1. **Team completes Setup + Foundational together** (T001-T045)
2. Once Foundational is done:
   - **Developer A**: User Story 1 (Auth & Profile)
   - **Developer B**: User Story 2 (Routines Display)
   - **Developer C**: User Story 5 (Admin Routines) [can work in parallel]
3. After US1 & US2 complete:
   - **Developer A**: User Story 3 (Workout Logging)
   - **Developer B**: User Story 4 (Progress Tracking) [depends on US3]
   - **Developer C**: User Story 6 & 7 (Admin Exercise & Users)

---

## Task Count Summary

| Phase | Task Count | User Story | Priority | Description |
|-------|------------|-----------|----------|-------------|
| Phase 1 | 19 tasks | Setup | N/A | Project initialization |
| Phase 2 | 26 tasks | Foundational | **BLOCKING** | Core infrastructure |
| Phase 3 | 25 tasks | US1 | P1 | Auth & Profile |
| Phase 4 | 11 tasks | US2 | P1 | View Routines |
| Phase 5 | 19 tasks | US3 | P1 | Log Workouts |
| Phase 6 | 15 tasks | US4 | P2 | Progress Tracking |
| Phase 7 | 18 tasks | US5 | P2 | Admin Routines |
| Phase 8 | 11 tasks | US6 | P3 | Admin Exercises |
| Phase 9 | 10 tasks | US7 | P3 | Admin Users |
| Phase 10 | 21 tasks | Polish | N/A | Cross-cutting |
| **TOTAL** | **175 tasks** | **7 stories** | | **Full MVP** |

**MVP Only** (Phase 1-5): **100 tasks**
**Full Product** (All Phases): **175 tasks**

---

## Notes

- [P] tasks = different files, no dependencies - can be parallelized
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group of related tasks
- Stop at any checkpoint to validate story independently
- **No tests per constitution** - Manual testing and validation only
- Focus on MVP (US1-3) first, then add US4-7 incrementally
- Admin panel (US5-7) can be built in parallel with user stories if team has capacity
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
