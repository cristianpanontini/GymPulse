# API Contract: Users

**Base Path**: `/api/v1/users`
**Purpose**: User profile management
**Authentication**: Required (JWT token)

---

## Endpoints

### GET /profile

Get current user's full profile.

**Headers**:
```
Authorization: Bearer <jwt_token>
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    id: string;
    email: string;
    dni: string;
    role: 'USER' | 'ADMIN';
    firstName: string | null;
    lastName: string | null;
    age: number | null;
    weight: number | null;      // kg
    height: number | null;      // cm
    sex: 'MALE' | 'FEMALE' | 'OTHER' | null;
    experienceLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | null;
    fitnessGoal: 'MUSCLE_GAIN' | 'FAT_LOSS' | 'RECOMPOSITION' | 'STRENGTH' | 'ENDURANCE' | null;
    assignedRoutineId: string | null;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
  }
}
```

---

### PUT /profile

Update current user's profile.

**Request Body** (all fields optional):
```typescript
{
  firstName?: string;
  lastName?: string;
  age?: number;           // >= 13
  weight?: number;        // kg, > 0
  height?: number;        // cm, > 0
  sex?: 'MALE' | 'FEMALE' | 'OTHER';
  experienceLevel?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  fitnessGoal?: 'MUSCLE_GAIN' | 'FAT_LOSS' | 'RECOMPOSITION' | 'STRENGTH' | 'ENDURANCE';
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    // Full updated user object (same as GET /profile)
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid input (age < 13, weight <= 0, etc.)
- `401 Unauthorized`: Invalid or missing token

**Validation Rules**:
- Age >= 13 if provided
- Weight > 0 if provided
- Height > 0 if provided

---

### GET / (Admin Only)

Get list of all users.

**Query Parameters**:
- `page?: number` (default: 1)
- `limit?: number` (default: 20, max: 100)
- `role?: 'USER' | 'ADMIN'` (filter by role)
- `isActive?: boolean` (filter by status)

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    users: Array<{
      id: string;
      email: string;
      dni: string;
      role: 'USER' | 'ADMIN';
      firstName: string | null;
      lastName: string | null;
      assignedRoutineId: string | null;
      isActive: boolean;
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

**Error Responses**:
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Not admin user

---

### GET /:id (Admin Only)

Get specific user's full profile.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    // Full user object including workout history summary
    id: string;
    email: string;
    dni: string;
    // ... all profile fields
    assignedRoutine: {
      id: string;
      name: string;
    } | null;
    workoutStats: {
      totalSessions: number;
      lastWorkoutDate: string | null;
    };
  }
}
```

**Error Responses**:
- `404 Not Found`: User ID doesn't exist

---

### PUT /:id (Admin Only)

Update any user's profile or status.

**Request Body** (all fields optional):
```typescript
{
  email?: string;
  firstName?: string;
  lastName?: string;
  age?: number;
  weight?: number;
  height?: number;
  sex?: 'MALE' | 'FEMALE' | 'OTHER';
  experienceLevel?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  fitnessGoal?: 'MUSCLE_GAIN' | 'FAT_LOSS' | 'RECOMPOSITION' | 'STRENGTH' | 'ENDURANCE';
  isActive?: boolean;     // Deactivate/reactivate account
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    // Updated user object
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid input
- `404 Not Found`: User ID doesn't exist
- `409 Conflict`: Email already in use

---

## Shared Types Location

Types defined in: `@gymtracker/types/src/user.types.ts`
