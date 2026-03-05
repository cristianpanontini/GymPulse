# Feature Specification: DoIt Goal Tracking Initial Page

**Feature Branch**: `001-initial-page-setup`
**Created**: 2026-03-03
**Status**: Draft
**Input**: User description: "Create the initial setup for a goal tracking web app called doit"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View and Track Active Goals (Priority: P1)

Users need to see their active goals at a glance with clear deadline information to stay on track with their commitments.

**Why this priority**: This is the core value proposition - seeing what goals are active and how much time remains. Without this, the app has no purpose.

**Independent Test**: Can be fully tested by displaying a list of goals with their end dates and calculated days remaining. Delivers immediate value by showing deadline visibility.

**Acceptance Scenarios**:

1. **Given** the user has active goals, **When** they open the app, **Then** all active goals are displayed in the left column with title, end date, and days remaining
2. **Given** a goal's end date is within 3 days, **When** the page renders, **Then** that goal is visually highlighted to draw attention
3. **Given** a goal's end date has passed, **When** the page renders, **Then** that goal is marked as overdue with distinct visual styling
4. **Given** the user is on a mobile device, **When** they view the page, **Then** active goals appear in a stacked layout above completed goals
5. **Given** the user is on a desktop device, **When** they view the page, **Then** active goals appear in the left column with completed goals on the right

---

### User Story 2 - Complete and Review Goals (Priority: P2)

Users need to mark goals as completed and review their achievement history for motivation and accountability.

**Why this priority**: Completing goals is the second most important action. The completed goals list provides positive reinforcement and historical tracking.

**Independent Test**: Can be fully tested by checking a goal's checkbox and verifying it moves to the completed column with a completion date.

**Acceptance Scenarios**:

1. **Given** an active goal is displayed, **When** the user clicks its checkbox, **Then** the goal immediately moves to the completed goals column
2. **Given** a goal is marked complete, **When** it appears in the completed column, **Then** it shows the title and the date it was completed
3. **Given** completed goals exist, **When** the user views them, **Then** they are visually distinct from active goals (different styling)
4. **Given** a goal is checked, **When** the UI updates, **Then** the change happens instantly without waiting for server confirmation (optimistic UI)

---

### User Story 3 - Create New Goals (Priority: P3)

Users need to add new goals with a title and end date to build their goal tracking list.

**Why this priority**: While important, users must be able to view goals before adding new ones makes sense. This is the natural third step after viewing and understanding the interface.

**Independent Test**: Can be fully tested by clicking "Add Goal", filling the form, and verifying the new goal appears in the active column.

**Acceptance Scenarios**:

1. **Given** the user is on the main page, **When** they click the "Add Goal" button, **Then** a modal form opens
2. **Given** the modal is open, **When** the user enters a title and end date and submits, **Then** the goal is added to the active goals column
3. **Given** the modal is open, **When** the user submits without entering required fields, **Then** validation errors are shown
4. **Given** a goal is successfully added, **When** the form submits, **Then** the modal closes and the form resets to empty state
5. **Given** the modal is open, **When** the user closes it without submitting, **Then** no goal is added and form data is cleared

---

### User Story 4 - Delete Goals (Priority: P4)

Users need to permanently remove goals (both active and completed) when they're no longer relevant.

**Why this priority**: Cleanup functionality is useful but not critical for initial usage. Users can function with the app even if they can't delete goals immediately.

**Independent Test**: Can be fully tested by clicking a delete button and verifying the goal is removed from the list.

**Acceptance Scenarios**:

1. **Given** an active goal is displayed, **When** the user clicks its delete button, **Then** the goal is permanently removed from the list
2. **Given** a completed goal is displayed, **When** the user clicks its delete button, **Then** the goal is permanently removed from the list
3. **Given** a goal is deleted, **When** the UI updates, **Then** the change happens instantly (optimistic UI)

---

### Edge Cases

- What happens when a user has zero active goals? (Display empty state message)
- What happens when a user has zero completed goals? (Display empty state message)
- What happens when calculating days remaining crosses midnight? (Recalculate dynamically on each render)
- What happens when a goal's end date is today? (Show "0 days remaining" or "Due today")
- What happens when the user tries to add a goal with an end date in the past? (Allow it - user may be tracking overdue goals retroactively)
- What happens when the modal is open and the user presses Escape? (Close modal without saving)
- What happens when there are many goals? (Scrollable columns)
- What happens to time zone handling for end dates? (Use local time zone for all date calculations)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display active goals in a dedicated column with title, end date, days remaining, checkbox, and delete button
- **FR-002**: System MUST display completed goals in a separate column with title, completion date, and delete button
- **FR-003**: System MUST calculate days remaining dynamically based on current date and goal end date
- **FR-004**: System MUST visually highlight goals that are within 3 days of their end date
- **FR-005**: System MUST visually mark goals as overdue when the end date has passed
- **FR-006**: System MUST move a goal from active to completed when its checkbox is clicked
- **FR-007**: System MUST record the completion date when a goal is marked complete
- **FR-008**: System MUST provide a primary action button to open the "Add Goal" modal
- **FR-009**: System MUST validate that title and end date are provided before allowing goal creation
- **FR-010**: System MUST add new goals to the active column after successful form submission
- **FR-011**: System MUST close the modal and reset the form after successful goal creation
- **FR-012**: System MUST allow permanent deletion of both active and completed goals
- **FR-013**: System MUST update UI instantly when goals are added, completed, or deleted (optimistic updates)
- **FR-014**: System MUST use a two-column layout on desktop (side-by-side)
- **FR-015**: System MUST use a stacked layout on mobile (active above completed)
- **FR-016**: System MUST apply a light theme with pastel colors throughout the interface
- **FR-017**: System MUST use rounded cards for goal display
- **FR-018**: System MUST include subtle shadows on interactive elements
- **FR-019**: System MUST provide smooth transitions and hover effects for micro-interactions
- **FR-020**: System MUST display empty state messages when no goals exist in a column

### Key Entities

- **Goal**: Represents a user's goal with a title, end date, completion status, and optional completion date. Active goals track time remaining; completed goals track when they were finished.

- **Modal State**: Represents the open/closed state of the "Add Goal" form, including current input values and validation errors.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can view all their active goals with deadline information in under 1 second after page load
- **SC-002**: Users can mark a goal as complete with a single click and see it move to completed column instantly
- **SC-003**: Users can create a new goal in under 15 seconds (3 clicks: open modal, fill form, submit)
- **SC-004**: Goals within 3 days of deadline are immediately visually distinguishable from other goals
- **SC-005**: The interface adapts seamlessly between mobile and desktop layouts without horizontal scrolling
- **SC-006**: All interactive elements (buttons, checkboxes) respond to hover/tap within 100ms
- **SC-007**: Days remaining calculation updates automatically when the user returns to the app on a new day
- **SC-008**: 100% of goals retain their data (title, dates) accurately after being created, completed, or moved

## Assumptions

- **Data Persistence**: Goals will be persisted (assumption: using browser localStorage, database, or similar - implementation detail not specified)
- **Single User**: Initial implementation assumes single-user usage (no multi-user authentication or data isolation)
- **Time Zone**: All dates use the user's local time zone for calculations and display
- **Date Format**: End dates are selected via a date picker (standard HTML date input assumed)
- **Deletion**: No "undo" functionality for deletions - users confirm their intent to delete (or deletion is instant)
- **Sorting**: Goals are displayed in the order they were created (or by end date - to be determined during planning)
- **Maximum Goals**: No enforced limit on number of goals (performance considerations for very large lists deferred to implementation)

## Design Constraints

- **Mobile-First**: Must design for mobile viewports first, then scale up to desktop
- **Accessibility**: Touch targets must be at least 44x44px for mobile usability
- **Performance**: UI updates must appear instant (optimistic updates complete in <100ms)
- **Visual Clarity**: No visual clutter - clean, minimal design prioritized over feature density
- **Color Palette**: Pastel colors (soft, muted tones) for a friendly, approachable aesthetic
- **Micro-Interactions**: Smooth transitions required for state changes (hover, complete, delete, modal open/close)
