# API Contract: Exercises

**Base Path**: `/api/v1/exercises`
**Purpose**: Exercise library management
**Authentication**: Required

---

## Endpoints

### GET /

Get list of exercises from library.

**Query Parameters**:
- `page?: number` (default: 1)
- `limit?: number` (default: 50, max: 100)
- `muscleGroup?: string` (filter by muscle group)
- `search?: string` (search by name)

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    exercises: Array<{
      id: string;
      name: string;
      description: string | null;
      muscleGroup: 'CHEST' | 'BACK' | 'SHOULDERS' | 'BICEPS' | 'TRICEPS' | 'LEGS' | 'CORE' | 'GLUTES' | 'CARDIO' | 'FULL_BODY';
      equipmentNeeded: string;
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

### GET /:id

Get single exercise details.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    id: string;
    name: string;
    description: string | null;
    muscleGroup: string;
    equipmentNeeded: string;
    createdAt: string;
    updatedAt: string;
  }
}
```

**Error Responses**:
- `404 Not Found`: Exercise doesn't exist

---

### POST / (Admin Only)

Create new exercise.

**Request Body**:
```typescript
{
  name: string;                 // Unique
  description?: string;
  muscleGroup: 'CHEST' | 'BACK' | 'SHOULDERS' | 'BICEPS' | 'TRICEPS' | 'LEGS' | 'CORE' | 'GLUTES' | 'CARDIO' | 'FULL_BODY';
  equipmentNeeded: string;      // e.g., "barbell", "dumbbells", "bodyweight"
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
    muscleGroup: string;
    equipmentNeeded: string;
    createdAt: string;
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid input
- `409 Conflict`: Exercise name already exists

---

### PUT /:id (Admin Only)

Update exercise details.

**Request Body** (all optional):
```typescript
{
  name?: string;
  description?: string;
  muscleGroup?: string;
  equipmentNeeded?: string;
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    // Updated exercise object
  }
}
```

**Error Responses**:
- `404 Not Found`: Exercise doesn't exist
- `409 Conflict`: New name already exists

---

### DELETE /:id (Admin Only)

Delete exercise from library.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    message: "Exercise deleted successfully";
  }
}
```

**Error Responses**:
- `400 Bad Request`: Exercise is used in routines or has workout history (cannot delete)
- `404 Not Found`: Exercise doesn't exist

**Note**: Exercise can only be deleted if not used in any routine and has no workout sets logged.

---

## Muscle Groups (Enum)

Valid muscle group values:
- `CHEST`
- `BACK`
- `SHOULDERS`
- `BICEPS`
- `TRICEPS`
- `LEGS`
- `CORE`
- `GLUTES`
- `CARDIO`
- `FULL_BODY`

---

## Shared Types Location

Types defined in: `@gymtracker/types/src/exercise.types.ts`
