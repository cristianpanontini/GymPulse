# Feature Specification: GymTracker MVP - Fitness Tracking Application

**Feature Branch**: `001-gymtracker-mvp`
**Created**: 2026-03-05
**Status**: Draft
**Input**: Complete MVP specification for GymTracker - Workout tracking application with backend API, mobile app, and admin panel

## User Scenarios & Testing *(mandatory)*

### User Story 1 - User Registration and Profile Setup (Priority: P1)

Users need to create an account and complete their fitness profile to receive personalized workout routines.

**Why this priority**: Without user accounts and profiles, no other features can function. This is the entry point to the entire system.

**Independent Test**: A user can complete registration, login, and view their profile. The system stores all profile data correctly and the admin can see the new user in the admin panel.

**Acceptance Scenarios**:

1. **Given** a new user downloads the mobile app, **When** they fill registration form with DNI, email, and password, **Then** account is created and they are logged in automatically
2. **Given** a newly registered user, **When** they complete fitness profile with personal data (name, surname, age, weight, height, sex) and fitness goals (muscle gain, fat loss, or recomposition), **Then** profile is saved and user can proceed to home screen
3. **Given** a registered user, **When** they login with email and password, **Then** they are authenticated and see their dashboard
4. **Given** a user forgot their password, **When** they request password recovery with their email, **Then** they receive a password reset link via email
5. **Given** a logged-in user, **When** they navigate to profile settings and update their information (weight, height, goals), **Then** changes are saved and reflected immediately

---

### User Story 2 - View Daily and Weekly Routine (Priority: P1)

Users need to see their assigned workout routine to know what exercises to perform each day.

**Why this priority**: This is the core value proposition - users must know what to train. Without this, the app has no purpose.

**Independent Test**: Admin assigns a routine to a user. User opens app and sees today's exercises with sets, reps, and rest periods. User can view the entire week's schedule.

**Acceptance Scenarios**:

1. **Given** a user has an assigned routine, **When** they open the app, **Then** they see today's workout with list of exercises, prescribed sets, reps, and rest periods
2. **Given** a user is viewing today's routine, **When** they tap on an exercise, **Then** they see detailed description including muscle group and equipment needed
3. **Given** a user wants to see the week ahead, **When** they navigate to weekly view, **Then** they see all 7 days with exercises assigned to each day
4. **Given** a user has no assigned routine, **When** they open the app, **Then** they see a message indicating no routine is assigned and instructions to contact admin

---

### User Story 3 - Log Workout Session (Priority: P1)

Users need to record their workout data (weight lifted, reps completed) during training sessions.

**Why this priority**: Workout logging is the primary user activity and generates all historical data for progress tracking.

**Independent Test**: User starts a workout, logs weight and reps for multiple sets across multiple exercises, completes the session. All data is saved and appears in workout history.

**Acceptance Scenarios**:

1. **Given** a user viewing today's routine, **When** they tap "Start Workout", **Then** a new workout session begins and the first exercise is displayed
2. **Given** a user is in an active workout session, **When** they complete a set and input weight lifted and reps performed, **Then** the set is recorded and the next set is displayed
3. **Given** a user is logging sets, **When** they complete all sets for an exercise, **Then** they can mark the exercise as completed and move to the next exercise
4. **Given** a user is in an active workout, **When** they add notes or effort level to the session, **Then** these notes are saved with the workout
5. **Given** a user completes all exercises, **When** they finish the workout session, **Then** the complete session is saved to history with timestamp
6. **Given** a user is mid-workout, **When** they need to pause or exit, **Then** their progress is saved and they can resume later

---

### User Story 4 - View Workout History and Basic Progress (Priority: P2)

Users need to see past workouts and track progress over time to stay motivated and measure improvement.

**Why this priority**: Progress visibility is key for user motivation and retention, but the app is functional without it in the short term.

**Independent Test**: User navigates to history section and sees list of past workout sessions. User selects an exercise and sees weight progression over time in table format. User can view personal records and basic metrics.

**Acceptance Scenarios**:

1. **Given** a user has completed workouts, **When** they navigate to workout history, **Then** they see chronological list of all past workout sessions with date and duration
2. **Given** a user is viewing workout history, **When** they tap on a specific session, **Then** they see complete details: exercises performed, sets, reps, weights, and notes
3. **Given** a user wants to track progress on an exercise, **When** they select an exercise from progress view, **Then** they see a table showing weight lifted over time for that exercise
4. **Given** a user views exercise progress, **When** they scroll through the data, **Then** they can see their personal record (highest weight) highlighted
5. **Given** a user accesses progress metrics, **When** they view weekly summary, **Then** they see total volume lifted, workout frequency (sessions per week), and consistency metrics

---

### User Story 5 - Admin Creates and Assigns Routines (Priority: P2)

Admins need to create workout routines and assign them to users to provide structured training programs.

**Why this priority**: Required for system to function, but can be done once during setup. Not a frequent ongoing activity like user workout logging.

**Independent Test**: Admin logs into web panel, creates a new routine with multiple exercises across different days, assigns it to a specific user. User immediately sees the new routine in their mobile app.

**Acceptance Scenarios**:

1. **Given** an admin is logged into the web panel, **When** they navigate to "Create Routine" and fill in routine name and description, **Then** a new routine is created
2. **Given** an admin is creating a routine, **When** they add exercises from the exercise library and specify sets, reps, rest periods, and day of the week for each, **Then** exercises are added to the routine in the specified order
3. **Given** an admin has created a complete routine, **When** they save the routine, **Then** it appears in the routine library and is available to assign
4. **Given** an admin views the user list, **When** they select a user and assign a routine to them, **Then** the routine is immediately active for that user
5. **Given** an admin wants to modify an existing routine, **When** they edit exercises, sets, or reps, **Then** changes are saved and all users with that routine see the updates

---

### User Story 6 - Admin Manages Exercise Library (Priority: P3)

Admins need to add new exercises to the library to expand available workout options.

**Why this priority**: The system can function with a pre-populated exercise library. Adding new exercises is useful but not blocking core functionality.

**Independent Test**: Admin creates a new exercise with name, description, muscle group, and equipment. The exercise appears in the library and can be added to routines.

**Acceptance Scenarios**:

1. **Given** an admin is in the exercise management section, **When** they click "Add Exercise" and fill in name, description, muscle group, and equipment needed, **Then** the exercise is created and added to the library
2. **Given** an admin views the exercise library, **When** they search or filter exercises by muscle group or equipment, **Then** matching exercises are displayed
3. **Given** an admin needs to update exercise details, **When** they edit an existing exercise, **Then** changes are saved and reflected in all routines using that exercise
4. **Given** an admin wants to remove an unused exercise, **When** they delete an exercise not currently used in any routine, **Then** the exercise is removed from the library

---

### User Story 7 - Admin Manages Users (Priority: P3)

Admins need to view user list, edit user information, and deactivate accounts for system management.

**Why this priority**: Important for administration but not needed for core user experience. Can be handled manually initially if needed.

**Independent Test**: Admin views all registered users, edits a user's profile information, deactivates a user account. Deactivated user cannot login.

**Acceptance Scenarios**:

1. **Given** an admin is logged into the web panel, **When** they navigate to user management, **Then** they see a list of all registered users with key information (name, email, registration date)
2. **Given** an admin views the user list, **When** they select a specific user, **Then** they can view full user profile including fitness goals and assigned routine
3. **Given** an admin is viewing a user profile, **When** they edit user information (name, email, physical stats), **Then** changes are saved and reflected in the user's account
4. **Given** an admin needs to deactivate a user, **When** they mark the user as inactive, **Then** the user can no longer login and their data is preserved but hidden from active user lists
5. **Given** an admin views user dashboard, **When** they check user's workout history and progress, **Then** they can see basic metrics to monitor user activity

---

### Edge Cases

- **What happens when a user tries to start a workout without an assigned routine?** System displays a message indicating no routine is available and suggests contacting the administrator.
- **What happens when a user logs sets with invalid data (negative weight, zero reps)?** System validates inputs and prevents saving invalid data, showing clear error messages.
- **What happens when a user exits the app mid-workout without finishing?** Workout progress is auto-saved locally, and user can resume or abandon the session on next app open.
- **What happens when an admin assigns a new routine to a user who is mid-workout in the old routine?** Current workout session continues with the old routine; new routine takes effect starting the next day.
- **What happens when a user has no internet connection?** User can view their current routine offline but cannot log workouts (requires backend sync). App shows clear offline status indicator.
- **What happens when a user's password reset link expires?** System displays error message and allows user to request a new reset link.
- **What happens when an admin deletes an exercise that's currently in active routines?** System prevents deletion and shows warning listing which routines use the exercise.

## Requirements *(mandatory)*

### Functional Requirements

**Authentication & User Management:**

- **FR-001**: System MUST allow user registration with DNI, email, and password
- **FR-002**: System MUST validate email format and prevent duplicate email registrations
- **FR-003**: System MUST hash passwords before storage using bcrypt
- **FR-004**: Users MUST be able to login with email and password, receiving a JWT token for session management
- **FR-005**: System MUST support password recovery via email with time-limited reset tokens
- **FR-006**: Users MUST be able to create and edit their fitness profile including: name, surname, DNI, age, weight, height, sex, experience level, and fitness goals
- **FR-007**: System MUST support two user roles: "user" (regular app user) and "admin" (web panel access)

**Routine Management:**

- **FR-008**: Admins MUST be able to create routines with name, description, and duration in weeks
- **FR-009**: Admins MUST be able to add exercises to routines specifying: exercise, prescribed sets, prescribed reps, rest period in seconds, day of week (1-7), and order within day
- **FR-010**: Admins MUST be able to assign a routine to a specific user
- **FR-011**: Users MUST be able to view their currently assigned routine
- **FR-012**: Users MUST be able to see exercises scheduled for the current day
- **FR-013**: Users MUST be able to view their full weekly routine (all 7 days)
- **FR-014**: Admins MUST be able to edit existing routines (changes apply to all users with that routine)

**Exercise Library:**

- **FR-015**: System MUST maintain a global exercise library accessible to admins
- **FR-016**: Admins MUST be able to create exercises with: name, description, primary muscle group, and required equipment
- **FR-017**: Admins MUST be able to edit or delete exercises (with safeguards for in-use exercises)
- **FR-018**: Users MUST be able to view exercise details (description, muscle group, equipment) when viewing their routine

**Workout Logging:**

- **FR-019**: Users MUST be able to start a workout session from their daily routine
- **FR-020**: System MUST create a workout session record with: user ID, routine ID, start timestamp, and status (in_progress or completed)
- **FR-021**: Users MUST be able to log individual sets with: exercise performed, weight in kg, reps completed, set number, and optional effort level (RPE scale)
- **FR-022**: Users MUST be able to add optional notes to the entire workout session
- **FR-023**: Users MUST be able to mark exercises as completed
- **FR-024**: Users MUST be able to finish the workout session, updating status to "completed" with end timestamp
- **FR-025**: System MUST save workout progress even if user exits mid-session (auto-save functionality)

**History & Progress Tracking:**

- **FR-026**: Users MUST be able to view chronological list of past workout sessions
- **FR-027**: Users MUST be able to view detailed breakdown of any past session (exercises, sets, reps, weights)
- **FR-028**: Users MUST be able to select an exercise and view weight progression over time (table or simple list format)
- **FR-029**: System MUST calculate and display personal records (maximum weight) per exercise
- **FR-030**: System MUST calculate total volume lifted per session (sum of weight × reps for all sets)
- **FR-031**: System MUST calculate weekly workout frequency (number of sessions per week)
- **FR-032**: Users MUST be able to view body weight evolution over time (from profile updates)

**Admin Panel:**

- **FR-033**: Admins MUST be able to login to web panel using email and password
- **FR-034**: Admins MUST be able to view list of all registered users with basic information
- **FR-035**: Admins MUST be able to view individual user profiles including workout history
- **FR-036**: Admins MUST be able to edit user information from the admin panel
- **FR-037**: Admins MUST be able to deactivate/reactivate user accounts
- **FR-038**: Admins MUST be able to view basic progress metrics for any user

### Non-Functional Requirements

**Security:**

- **NFR-001**: All passwords MUST be hashed using bcrypt with appropriate salt rounds
- **NFR-002**: JWT tokens MUST have expiration (suggested: 7 days for mobile, 24 hours for admin panel)
- **NFR-003**: All API communication MUST use HTTPS in production environments
- **NFR-004**: System MUST validate and sanitize all user inputs to prevent SQL injection and XSS attacks
- **NFR-005**: Database ORM MUST use prepared statements for all queries

**Performance:**

- **NFR-006**: API endpoints MUST respond within 200ms for simple queries (p95)
- **NFR-007**: Mobile app MUST start within 2 seconds on mid-range devices (2-3 year old phones)
- **NFR-008**: Mobile app UI MUST maintain 60 FPS during animations and transitions
- **NFR-009**: Database MUST have indexes on all foreign keys and frequently queried fields

**Usability:**

- **NFR-010**: Mobile app tap targets MUST be minimum 44x44 pixels
- **NFR-011**: Mobile app MUST show immediate visual feedback for all user actions
- **NFR-012**: Mobile app MUST display loading states for all asynchronous operations
- **NFR-013**: Mobile app workout logging flow MUST be optimized for minimal taps during training
- **NFR-014**: Error messages MUST be user-friendly and actionable (not technical error codes)

**Reliability:**

- **NFR-015**: System MUST auto-save workout progress to prevent data loss if app crashes or user exits
- **NFR-016**: System MUST maintain data integrity using database transactions for multi-step operations

### Key Entities *(include if feature involves data)*

- **User**: Represents a person using the system. Contains personal data (name, surname, DNI, email, hashed password), fitness profile (age, weight, height, sex, experience level, goals), role (user or admin), account status (active/inactive), and timestamps. Relationships: has many workout sessions, has one assigned routine.

- **Routine**: Represents a structured workout program. Contains name, description, duration in weeks, and timestamps. Relationships: belongs to admin (creator), has many routine exercises, assigned to many users.

- **Exercise**: Represents a single exercise in the global library. Contains name, description, primary muscle group (e.g., "chest", "legs", "back"), required equipment (e.g., "barbell", "dumbbells", "bodyweight"), and timestamps. Relationships: used in many routine exercises, logged in many workout sets.

- **RoutineExercise**: Represents an exercise programmed within a specific routine. Contains reference to routine, reference to exercise, prescribed sets count, prescribed reps count, rest period in seconds, day of week (1-7), order within that day, and timestamps. Relationships: belongs to one routine, references one exercise.

- **WorkoutSession**: Represents a single training session performed by a user. Contains reference to user, reference to routine being followed, start timestamp, end timestamp, status (in_progress or completed), optional notes, and created/updated timestamps. Relationships: belongs to one user, references one routine, has many workout sets.

- **WorkoutSet**: Represents a single set performed during a workout. Contains reference to workout session, reference to exercise performed, weight in kg (decimal), reps completed (integer), set number within exercise, optional effort level (RPE 1-10), and timestamp. Relationships: belongs to one workout session, references one exercise.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete registration and profile setup in under 3 minutes
- **SC-002**: Users can start logging their first workout within 30 seconds of opening the app (assuming routine is assigned)
- **SC-003**: Users can log a complete set (weight + reps) with maximum 3 taps
- **SC-004**: System successfully stores 100% of workout session data without data loss
- **SC-005**: Mobile app maintains 99% crash-free sessions on both iOS and Android
- **SC-006**: API responds to routine fetch requests within 200ms for 95% of requests
- **SC-007**: Users can view their workout history going back to their first session with complete accuracy
- **SC-008**: Admin can create and assign a new routine to a user in under 5 minutes
- **SC-009**: System supports at least 100 concurrent users without performance degradation
- **SC-010**: Password reset emails are delivered within 60 seconds of request

## Assumptions

1. **Email Delivery**: Assuming password reset emails will use a standard SMTP service (e.g., SendGrid, AWS SES) configured by deployment team
2. **Exercise Library**: Assuming an initial seed of 50-100 common gym exercises will be pre-populated in the database at deployment
3. **Concurrent Users**: MVP is designed for initial scale of up to 100 users; horizontal scaling considerations are documented in constitution for future growth
4. **Offline Support**: Full offline capability is deferred to post-MVP; MVP requires internet connection for workout logging
5. **Mobile Platforms**: Targeting iOS 13+ and Android 8+ for React Native compatibility
6. **Database Hosting**: PostgreSQL will be hosted in a containerized environment (Docker) with persistent volumes
7. **Media Storage**: Exercise descriptions are text-only in MVP; image/video support deferred to future phases
8. **Time Zones**: All timestamps stored in UTC; mobile app displays in user's local timezone
9. **Weight Units**: System stores weight in kilograms; conversion to pounds can be added in UI later if needed
10. **Session Management**: JWT tokens stored in mobile device secure storage (Keychain on iOS, Keystore on Android)

## Out of Scope

The following features are explicitly **excluded** from the MVP and deferred to future phases:

**Phase 2 (Notifications & Reminders):**
- Push notifications for workout reminders
- Achievement notifications (PRs, streaks)
- Motivational messages

**Phase 3 (Enhanced Exercise Experience):**
- Exercise replacement during workouts (suggest alternatives)
- Exercise search and filtering in mobile app
- Exercise video demonstrations
- Exercise images

**Phase 4 (AI & Intelligence):**
- AI-powered exercise suggestions based on equipment/goals
- Automatic weight progression recommendations
- Personalized routine generation

**Future Phases:**
- Advanced progress visualization (graphs, charts, trend analysis)
- Social features (sharing workouts, leaderboards, friends)
- User-created custom routines (without admin)
- Workout templates library
- Multi-language support
- Integration with fitness trackers (Apple Health, Google Fit)
- Nutrition tracking
- Export workout data (CSV, PDF reports)
- Dark mode UI theme
