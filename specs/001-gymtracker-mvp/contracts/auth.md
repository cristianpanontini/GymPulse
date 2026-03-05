# API Contract: Authentication

**Base Path**: `/api/v1/auth`
**Purpose**: User registration, login, and password recovery

---

## Endpoints

### POST /register

Register a new user account.

**Request Body**:
```typescript
{
  email: string;        // Valid email format
  password: string;     // Minimum 8 characters
  dni: string;          // Unique document number
}
```

**Response** (201 Created):
```typescript
{
  success: true;
  data: {
    user: {
      id: string;
      email: string;
      dni: string;
      role: 'USER' | 'ADMIN';
      isActive: boolean;
      createdAt: string;  // ISO 8601
    };
    token: string;  // JWT token
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid input (email format, password length, missing fields)
  ```typescript
  {
    success: false;
    error: "Email must be a valid email address";
    statusCode: 400;
  }
  ```
- `409 Conflict`: Email or DNI already exists
  ```typescript
  {
    success: false;
    error: "Email already registered";
    statusCode: 409;
  }
  ```

**Validation Rules**:
- Email must be valid format and unique
- Password minimum 8 characters
- DNI must be unique
- All fields required

---

### POST /login

Authenticate existing user.

**Request Body**:
```typescript
{
  email: string;
  password: string;
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    user: {
      id: string;
      email: string;
      dni: string;
      role: 'USER' | 'ADMIN';
      firstName: string | null;
      lastName: string | null;
      isActive: boolean;
    };
    token: string;  // JWT token
  }
}
```

**Error Responses**:
- `400 Bad Request`: Missing fields
- `401 Unauthorized`: Invalid credentials or inactive account
  ```typescript
  {
    success: false;
    error: "Invalid email or password";
    statusCode: 401;
  }
  ```

**Validation Rules**:
- Email and password required
- Account must be active (isActive = true)

---

### POST /forgot-password

Request password reset email.

**Request Body**:
```typescript
{
  email: string;
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    message: "Password reset email sent if account exists";
  }
}
```

**Note**: Always returns 200 OK to prevent email enumeration attacks, even if email doesn't exist.

**Behavior**:
- If email exists: Generate reset token, send email with reset link
- If email doesn't exist: Return success message (no email sent)
- Reset token expires after 1 hour

---

### POST /reset-password

Reset password using token from email.

**Request Body**:
```typescript
{
  token: string;       // Token from reset email
  newPassword: string; // Minimum 8 characters
}
```

**Response** (200 OK):
```typescript
{
  success: true;
  data: {
    message: "Password reset successful";
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid token format or password too short
- `401 Unauthorized`: Token expired or invalid
  ```typescript
  {
    success: false;
    error: "Reset token is invalid or has expired";
    statusCode: 401;
  }
  ```

**Validation Rules**:
- Token must be valid and not expired
- New password minimum 8 characters

---

### GET /me

Get currently authenticated user info (requires JWT token).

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
    weight: number | null;
    height: number | null;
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

**Error Responses**:
- `401 Unauthorized`: Missing or invalid token
  ```typescript
  {
    success: false;
    error: "Unauthorized";
    statusCode: 401;
  }
  ```

---

## JWT Token Structure

**Payload**:
```typescript
{
  sub: string;      // User ID
  email: string;    // User email
  role: string;     // User role
  iat: number;      // Issued at (timestamp)
  exp: number;      // Expiration (timestamp)
}
```

**Expiration**:
- Mobile app: 7 days
- Admin panel: 24 hours

**Secret**: Stored in environment variable `JWT_SECRET`

---

## Security Notes

1. **Password Hashing**: bcrypt with salt rounds = 10
2. **Reset Tokens**: Cryptographically secure random tokens, stored hashed in database
3. **Rate Limiting**: Implement rate limiting on login and forgot-password endpoints (not in MVP)
4. **Token Storage**:
   - Mobile: Secure storage (Keychain/Keystore)
   - Admin: HttpOnly cookie
5. **HTTPS**: Required in production

---

## Shared Types Location

All request/response types defined in: `@gymtracker/types/src/auth.types.ts`

Example:
```typescript
// @gymtracker/types/src/auth.types.ts
export interface RegisterRequest {
  email: string;
  password: string;
  dni: string;
}

export interface LoginResponse {
  user: UserDTO;
  token: string;
}

// ... etc
```
