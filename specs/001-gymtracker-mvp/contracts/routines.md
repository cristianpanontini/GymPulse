# API Contract: Routines

**Base Path**: `/api/v1/routines`
**Purpose**: Routine management (CRUD and assignment)
**Authentication**: Required

---

## Endpoints

### GET /my-routine

Get currently assigned routine for authenticated user.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    id: string;
    name: string;
    description: string | null;
    durationWeeks: number;
    exercises: Array<{
      id: string;
      exerciseId: string;
      exercise: {
        id: string;
        name: string;
        description: string | null;
        muscleGroup: string;
        equipmentNeeded: string;
      };
      sets: number;
      reps: number;
      restSeconds: number;
      dayOfWeek: number;     // 1-7
      orderInDay: number;
    }>;
  } | null  // null if no routine assigned
}
```

---

### GET /my-routine/today

Get today's exercises from assigned routine.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    routineId: string;
    routineName: string;
    dayOfWeek: number;     // Current day (1-7)
    exercises: Array<{
      id: string;
      exercise: {
        id: string;
        name: string;
        description: string | null;
        muscleGroup: string;
        equipmentNeeded: string;
      };
      sets: number;
      reps: number;
      restSeconds: number;
      orderInDay: number;
    }>;
  } | null  // null if no routine or no exercises for today
}
```

---

### GET / (Admin Only)

Get list of all routines.

**Query Parameters**:
- `page?: number` (default: 1)
- `limit?: number` (default: 20)

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    routines: Array<{
      id: string;
      name: string;
      description: string | null;
      durationWeeks: number;
      exerciseCount: number;      // Number of exercises
      assignedUserCount: number;  // Number of users
      createdAt: string;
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

### POST / (Admin Only)

Create new routine.

**Request Body**:
```typescript
{
  name: string;
  description?: string;
  durationWeeks: number;  // >= 1
}
```

**Response** (201 Created):
```typescript
{
  success: true;
  data: {
    id: string;
    name: string;
    description: string | null;
    durationWeeks: number;
    createdAt: string;
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid input
- `409 Conflict`: Routine name already exists

---

### GET /:id (Admin Only)

Get routine details including all exercises.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    id: string;
    name: string;
    description: string | null;
    durationWeeks: number;
    exercises: Array<{
      id: string;
      exerciseId: string;
      exercise: {
        id: string;
        name: string;
        muscleGroup: string;
        equipmentNeeded: string;
      };
      sets: number;
      reps: number;
      restSeconds: number;
      dayOfWeek: number;
      orderInDay: number;
    }>;
    assignedUsers: Array<{
      id: string;
      email: string;
      firstName: string | null;
      lastName: string | null;
    }>;
    createdAt: string;
    updatedAt: string;
  }
}
```

**Error Responses**:
- `404 Not Found`: Routine doesn't exist

---

### PUT /:id (Admin Only)

Update routine metadata.

**Request Body** (all optional):
```typescript
{
  name?: string;
  description?: string;
  durationWeeks?: number;
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    // Updated routine object
  }
}
```

---

### DELETE /:id (Admin Only)

Delete routine.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    message: "Routine deleted successfully";
  }
}
```

**Error Responses**:
- `400 Bad Request`: Routine has workout history (cannot delete)
- `404 Not Found`: Routine doesn't exist

**Note**: Routine can only be deleted if no workout sessions reference it.

---

### POST /:id/exercises (Admin Only)

Add exercise to routine.

**Request Body**:
```typescript
{
  exerciseId: string;
  sets: number;           // >= 1
  reps: number;           // >= 1
  restSeconds: number;    // >= 0
  dayOfWeek: number;      // 1-7
  orderInDay: number;     // >= 1
}
```

**Response** (201 Created):
```typescript
{
  success: true;
  data: {
    id: string;
    routineId: string;
    exerciseId: string;
    sets: number;
    reps: number;
    restSeconds: number;
    dayOfWeek: number;
    orderInDay: number;
  }
}
```

---

### PUT /:id/exercises/:exerciseId (Admin Only)

Update exercise in routine.

**Request Body** (all optional):
```typescript
{
  sets?: number;
  reps?: number;
  restSeconds?: number;
  dayOfWeek?: number;
  orderInDay?: number;
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    // Updated routine exercise
  }
}
```

---

### DELETE /:id/exercises/:exerciseId (Admin Only)

Remove exercise from routine.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    message: "Exercise removed from routine";
  }
}
```

---

### POST /:id/assign (Admin Only)

Assign routine to user.

**Request Body**:
```typescript
{
  userId: string;
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    message: "Routine assigned to user successfully";
    user: {
      id: string;
      email: string;
      assignedRoutineId: string;
    };
  }
}
```

**Note**: Assigning a new routine replaces any previously assigned routine.

---

### POST /:id/unassign (Admin Only)

Unassign routine from user.

**Request Body**:
```typescript
{
  userId: string;
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    message: "Routine unassigned from user";
  }
}
```

---

## Shared Types Location

Types defined in: `@gymtracker/types/src/routine.types.ts`
