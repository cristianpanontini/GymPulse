# API Contract: Progress

**Base Path**: `/api/v1/progress`
**Purpose**: Progress tracking, metrics, and personal records
**Authentication**: Required

---

## Endpoints

### GET /exercises/:exerciseId/history

Get weight progression history for specific exercise.

**Query Parameters**:
- `limit?: number` (default: 50, max: 200)

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    exercise: {
      id: string;
      name: string;
      muscleGroup: string;
    };
    history: Array<{
      date: string;           // ISO 8601 date
      sessionId: string;
      weightKg: number;
      repsCompleted: number;
      setNumber: number;
      volume: number;         // weightKg × repsCompleted
    }>;
    personalRecord: {
      weightKg: number;
      repsCompleted: number;
      date: string;
      sessionId: string;
    } | null;
  }
}
```

**Note**: Returns sets ordered by date descending (most recent first), limited by `limit` parameter.

---

### GET /exercises/:exerciseId/records

Get personal record (PR) for specific exercise.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    exercise: {
      id: string;
      name: string;
    };
    maxWeight: {
      weightKg: number;
      repsCompleted: number;
      date: string;
      sessionId: string;
    } | null;
    maxVolume: {
      weightKg: number;
      repsCompleted: number;
      volume: number;
      date: string;
      sessionId: string;
    } | null;
    maxReps: {
      weightKg: number;
      repsCompleted: number;
      date: string;
      sessionId: string;
    } | null;
  }
}
```

**Error Responses**:
- `404 Not Found`: Exercise doesn't exist or user has no history for this exercise

---

### GET /summary

Get overall progress summary for current user.

**Query Parameters**:
- `period?: 'week' | 'month' | 'all'` (default: 'week')

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    period: 'week' | 'month' | 'all';
    workoutStats: {
      totalSessions: number;
      completedSessions: number;
      totalSets: number;
      totalVolume: number;        // Sum of all weight × reps
      averageSessionDuration: number;  // Minutes
      frequency: number;          // Sessions per week
    };
    exerciseBreakdown: Array<{
      exerciseId: string;
      exerciseName: string;
      muscleGroup: string;
      totalSets: number;
      totalVolume: number;
      averageWeight: number;
      lastPerformed: string;      // ISO 8601 date
    }>;
    recentRecords: Array<{
      exerciseId: string;
      exerciseName: string;
      recordType: 'MAX_WEIGHT' | 'MAX_VOLUME' | 'MAX_REPS';
      value: number;
      date: string;
    }>;
  }
}
```

---

### GET /bodyweight

Get body weight evolution over time.

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    current: number | null;     // Current weight (kg)
    history: Array<{
      weightKg: number;
      date: string;             // Date when weight was updated
    }>;
  }
}
```

**Note**: Body weight history is derived from user profile updates. Each time user updates their weight in profile, a data point is added.

---

### GET /volume

Get total volume lifted over time.

**Query Parameters**:
- `period?: 'week' | 'month' | 'year'` (default: 'week')
- `groupBy?: 'day' | 'week' | 'month'` (default: 'day' for week, 'week' for month, 'month' for year)

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    period: string;
    groupBy: string;
    dataPoints: Array<{
      date: string;             // ISO 8601 date (start of period)
      totalVolume: number;      // Sum of weight × reps for period
      sessionCount: number;     // Number of sessions in period
      setCount: number;         // Number of sets in period
    }>;
    total: number;              // Total volume for entire period
  }
}
```

---

### GET /frequency

Get workout frequency statistics.

**Query Parameters**:
- `weeks?: number` (default: 12, max: 52)

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    weeks: number;
    weeklyBreakdown: Array<{
      weekStart: string;        // ISO 8601 date (Monday)
      sessionCount: number;
      totalVolume: number;
      completedSessions: number;
    }>;
    averageFrequency: number;   // Average sessions per week
    consistency: number;        // Percentage of weeks with at least 1 workout
  }
}
```

---

### GET /admin/:userId/summary (Admin Only)

Get progress summary for specific user.

**Query Parameters**:
- `period?: 'week' | 'month' | 'all'` (default: 'month')

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    user: {
      id: string;
      email: string;
      firstName: string | null;
      lastName: string | null;
    };
    // Same structure as GET /summary
  }
}
```

**Error Responses**:
- `403 Forbidden`: Not admin user
- `404 Not Found`: User doesn't exist

---

## Calculations

### Volume
```
volume = weightKg × repsCompleted
```

### Session Duration
```
duration = completedAt - startedAt (in minutes)
```

### Frequency
```
frequency = totalSessions / numberOfWeeks
```

### Personal Records
- **Max Weight**: Highest weight lifted for any number of reps
- **Max Volume**: Highest single-set volume (weight × reps)
- **Max Reps**: Highest reps completed at any weight

---

## Shared Types Location

Types defined in: `@gymtracker/types/src/progress.types.ts`
