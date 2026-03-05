# API Contract: Workouts

**Base Path**: `/api/v1/workouts`
**Purpose**: Workout session and set logging
**Authentication**: Required

---

## Endpoints

### POST /sessions

Start a new workout session.

**Request Body**:
```typescript
{
  routineId: string;    // Routine being followed
  notes?: string;       // Optional session notes
}
```

**Response** (201 Created):
```typescript
{
  success: true;
  data: {
    id: string;
    userId: string;
    routineId: string;
    startedAt: string;    // ISO 8601
    completedAt: null;
    status: 'IN_PROGRESS';
    notes: string | null;
    createdAt: string;
  }
}
```

**Error Responses**:
- `400 Bad Request`: User already has an active (IN_PROGRESS) session
- `404 Not Found`: Routine doesn't exist

**Note**: User can only have one active session at a time.

---

### GET /sessions/active

Get current user's active workout session (if any).

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    id: string;
    userId: string;
    routineId: string;
    routine: {
      id: string;
      name: string;
    };
    startedAt: string;
    status: 'IN_PROGRESS';
    notes: string | null;
    sets: Array<{
      id: string;
      exerciseId: string;
      exercise: {
        id: string;
        name: string;
      };
      weightKg: number;
      repsCompleted: number;
      setNumber: number;
      effortLevel: number | null;
      createdAt: string;
    }>;
  } | null  // null if no active session
}
```

---

### PUT /sessions/:id

Update workout session (add notes or complete session).

**Request Body** (all optional):
```typescript
{
  notes?: string;
  status?: 'COMPLETED' | 'ABANDONED';
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    id: string;
    userId: string;
    routineId: string;
    startedAt: string;
    completedAt: string | null;  // Set when status = COMPLETED
    status: 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';
    notes: string | null;
    updatedAt: string;
  }
}
```

**Error Responses**:
- `404 Not Found`: Session doesn't exist
- `403 Forbidden`: Session doesn't belong to current user

**Note**: Setting status to COMPLETED automatically sets completedAt to current timestamp.

---

### POST /sessions/:id/sets

Log a set during workout session.

**Request Body**:
```typescript
{
  exerciseId: string;
  weightKg: number;       // >= 0
  repsCompleted: number;  // >= 1
  setNumber: number;      // >= 1
  effortLevel?: number;   // 1-10 (RPE)
}
```

**Response** (201 Created):
```typescript
{
  success: true;
  data: {
    id: string;
    sessionId: string;
    exerciseId: string;
    weightKg: number;
    repsCompleted: number;
    setNumber: number;
    effortLevel: number | null;
    createdAt: string;
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid input (negative weight, zero reps, etc.)
- `404 Not Found`: Session or exercise doesn't exist
- `403 Forbidden`: Session doesn't belong to current user or session not IN_PROGRESS

**Validation Rules**:
- weightKg >= 0
- repsCompleted >= 1
- setNumber >= 1
- effortLevel between 1-10 if provided
- Session must be IN_PROGRESS

---

### GET /sessions

Get workout session history for current user.

**Query Parameters**:
- `page?: number` (default: 1)
- `limit?: number` (default: 20)
- `status?: string` (filter by status)

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    sessions: Array<{
      id: string;
      routine: {
        id: string;
        name: string;
      };
      startedAt: string;
      completedAt: string | null;
      status: 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';
      notes: string | null;
      setCount: number;         // Total sets logged
      totalVolume: number;      // Sum of (weight × reps) for all sets
    }>;
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }
}
```

---

### GET /sessions/:id

Get detailed view of specific workout session.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    id: string;
    userId: string;
    routine: {
      id: string;
      name: string;
    };
    startedAt: string;
    completedAt: string | null;
    status: string;
    notes: string | null;
    sets: Array<{
      id: string;
      exercise: {
        id: string;
        name: string;
        muscleGroup: string;
      };
      weightKg: number;
      repsCompleted: number;
      setNumber: number;
      effortLevel: number | null;
      createdAt: string;
    }>;
    summary: {
      totalSets: number;
      totalVolume: number;
      duration: number;         // Minutes (if completed)
      exercisesCompleted: number;
    };
  }
}
```

**Error Responses**:
- `404 Not Found`: Session doesn't exist
- `403 Forbidden`: Session doesn't belong to current user

---

## Workout Status (Enum)

Valid status values:
- `IN_PROGRESS`: Session active, user is logging sets
- `COMPLETED`: Session finished normally
- `ABANDONED`: Session exited without completion

---

## Shared Types Location

Types defined in: `@gymtracker/types/src/workout.types.ts`
