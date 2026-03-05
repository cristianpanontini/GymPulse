# Research & Technology Decisions: GymTracker MVP

**Date**: 2026-03-05
**Feature**: GymTracker MVP - Fitness Tracking Application
**Purpose**: Document technology research, decisions, and rationale for implementation plan

---

## 1. ORM Selection: Prisma vs TypeORM

### Decision: **Prisma**

### Rationale:
- **Superior Type Safety**: Prisma Client generates fully typed queries from schema, eliminating runtime type errors
- **Declarative Schema**: Schema definition is more readable and maintainable than decorator-based approach
- **Developer Experience**: Prisma Studio provides visual database browser for development
- **Migrations**: Automatic migration generation with up/down support
- **Modern Architecture**: Better suited for greenfield projects
- **NestJS Integration**: Well-documented integration pattern with `@nestjs/prisma` library

### Alternatives Considered:
- **TypeORM**: More verbose, decorator-heavy API, but deeper NestJS integration out-of-the-box
  - *Rejected because*: Prisma's type generation and schema-first approach provide better type safety for our monorepo setup

### Implementation Approach:
```typescript
// Prisma schema defines models
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  // ... fields
}

// Generated Prisma Client provides fully typed queries
const user = await prisma.user.findUnique({
  where: { email: 'user@example.com' }
})
// TypeScript knows exact shape of `user`
```

---

## 2. Mobile State Management: Context API vs Redux

### Decision: **React Context API**

### Rationale:
- **Simplicity**: No additional dependencies, built into React
- **Sufficient for MVP**: Application state is not overly complex
- **Less Boilerplate**: Context + hooks is more concise than Redux actions/reducers
- **Easier Onboarding**: Standard React patterns, no new paradigms to learn
- **Performance Acceptable**: With proper memoization, re-render performance is adequate for MVP scale

### Alternatives Considered:
- **Redux Toolkit**: More powerful state management with time-travel debugging
  - *Rejected because*: Overkill for MVP, adds complexity without immediate benefit
- **Zustand**: Lightweight alternative to Redux
  - *Rejected because*: Context API is sufficient and doesn't require external dependency

### Implementation Approach:
```typescript
// AuthContext.tsx
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Auth methods...

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Usage in components
const { user, login } = useAuth();
```

**Contexts to Create**:
1. `AuthContext` - User authentication state and token
2. `WorkoutContext` - Active workout session state
3. `UserContext` - User profile and preferences

---

## 3. Package Manager: npm vs pnpm vs yarn

### Decision: **pnpm**

### Rationale:
- **Disk Space Efficiency**: Content-addressable storage saves significant disk space in monorepo
- **Fast Installation**: Parallel downloads and efficient caching
- **Strict Node Modules**: Prevents phantom dependencies (accessing packages not in package.json)
- **Workspace Support**: First-class monorepo workspace support
- **Growing Adoption**: Increasingly popular in modern monorepo projects

### Alternatives Considered:
- **npm workspaces**: Built-in, no installation needed
  - *Rejected because*: Slower installation, larger lockfile, less efficient disk usage
- **yarn workspaces**: Popular and mature
  - *Rejected because*: pnpm is faster and more space-efficient

### Implementation Approach:
```yaml
# pnpm-workspace.yaml
packages:
  - 'backend'
  - 'mobile'
  - 'admin'
  - 'packages/*'
```

**Installation**:
```bash
npm install -g pnpm
pnpm install   # installs all workspace dependencies
```

---

## 4. Validation: Zod vs class-validator

### Decision: **class-validator + class-transformer**

### Rationale:
- **Native NestJS Integration**: NestJS ValidationPipe uses class-validator out of the box
- **Decorator-Based**: Aligns with NestJS decorator patterns
- **Comprehensive**: Supports complex validation rules and custom validators
- **DTO Pattern**: Natural fit with NestJS DTO pattern using classes
- **Transformation**: class-transformer handles type coercion automatically

### Alternatives Considered:
- **Zod**: Schema-first validation with excellent TypeScript inference
  - *Rejected because*: class-validator integrates more naturally with NestJS, and validation is only needed in backend (not shared runtime validation)

### Implementation Approach:
```typescript
// DTOs with class-validator
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  dni: string;
}

// NestJS automatically validates
@Post('register')
async register(@Body() dto: RegisterDto) {
  // dto is validated automatically
}
```

**Note**: For shared types between backend/mobile/admin, we use plain TypeScript interfaces in `/packages/types` without runtime validation. Validation only happens at the backend boundary.

---

## 5. JWT Authentication Implementation

### Decision: **passport-jwt with NestJS**

### Rationale:
- **Standard Pattern**: passport-jwt is the recommended approach for NestJS JWT auth
- **Flexible**: Supports multiple strategies (JWT, local, OAuth in future)
- **Guards**: Integrates seamlessly with NestJS guards for route protection
- **Decorators**: Custom decorators for extracting user from request

### Implementation Approach:
```typescript
// JWT Strategy
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  async validate(payload: { sub: string; email: string }) {
    return await this.prisma.user.findUnique({ where: { id: payload.sub } });
  }
}

// Usage in controllers
@UseGuards(JwtAuthGuard)
@Get('profile')
getProfile(@CurrentUser() user: User) {
  return user;
}
```

**Token Configuration**:
- **Expiration**: 7 days for mobile, 24 hours for admin panel
- **Storage**: Keychain (iOS), Keystore (Android), HttpOnly cookie (admin)
- **Refresh**: Not in MVP, users re-login after token expires

---

## 6. Monorepo Workspace Configuration

### Decision: **pnpm workspaces with TypeScript project references**

### Configuration:
```json
// Root package.json
{
  "name": "gymtracker-monorepo",
  "private": true,
  "workspaces": ["backend", "mobile", "admin", "packages/*"],
  "scripts": {
    "dev:backend": "pnpm --filter backend dev",
    "dev:admin": "pnpm --filter admin dev",
    "dev:mobile": "pnpm --filter mobile start",
    "build:all": "pnpm -r build"
  }
}
```

**Package References**:
```json
// backend/package.json
{
  "dependencies": {
    "@gymtracker/types": "workspace:*"
  }
}

// mobile/package.json
{
  "dependencies": {
    "@gymtracker/types": "workspace:*"
  }
}
```

---

## 7. Prisma Integration with NestJS

### Best Practices:
1. **PrismaService as Injectable**: Wrap Prisma Client in NestJS service
2. **Lifecycle Hooks**: Use `onModuleInit` for connection, `enableShutdownHooks` for cleanup
3. **Global Module**: Make PrismaModule global to avoid repeated imports
4. **Error Handling**: Transform Prisma errors to HTTP exceptions

### Implementation:
```typescript
// prisma.service.ts
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }

  async enableShutdownHooks(app: INestApplication) {
    this.$on('beforeExit', async () => {
      await app.close();
    });
  }
}

// prisma.module.ts
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
```

---

## 8. React Native Navigation Patterns

### Decision: **React Navigation 6.x with Stack Navigators**

### Navigation Structure:
```typescript
// AppNavigator.tsx
const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { user } = useAuth();

  return (
    <NavigationContainer>
      {user ? (
        // Authenticated routes
        <Stack.Navigator>
          <Stack.Screen name="DailyRoutine" component={DailyRoutineScreen} />
          <Stack.Screen name="WorkoutSession" component={WorkoutSessionScreen} />
          <Stack.Screen name="Progress" component={ProgressScreen} />
          {/* ... more screens */}
        </Stack.Navigator>
      ) : (
        // Auth routes
        <Stack.Navigator>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
```

**Navigation Flow**:
1. Auth Navigator (Login/Register) → Main Navigator
2. Main Navigator: Tab Navigator with Daily Routine, Progress, Profile
3. Stack Navigator within each tab for drill-down

---

## 9. Next.js 14 App Router Patterns for Admin Panel

### Key Patterns:
1. **Server Components by Default**: Use client components only when needed (forms, interactivity)
2. **File-Based Routing**: Leverage app directory structure for routes
3. **Layouts**: Shared layouts for dashboard sections
4. **Route Handlers**: API routes in app directory for backend proxying if needed

### Directory Structure:
```
app/
├── layout.tsx          # Root layout (shell)
├── page.tsx            # Dashboard home
├── (auth)/             # Route group (doesn't affect URL)
│   └── login/
│       └── page.tsx
└── (dashboard)/        # Route group with shared layout
    ├── layout.tsx      # Dashboard layout (sidebar, nav)
    ├── users/
    │   └── page.tsx
    └── routines/
        └── page.tsx
```

---

## 10. Docker & Docker Compose Configuration

### Services:
1. **postgres**: PostgreSQL 15 database
2. **backend**: NestJS API
3. **admin**: Next.js admin panel
4. **mobile**: Not containerized (runs on physical device/emulator)

### Docker Compose Strategy:
```yaml
services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: gymtracker
      POSTGRES_USER: gymtracker
      POSTGRES_PASSWORD: password
    volumes:
      - postgres-data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    depends_on:
      - postgres
    environment:
      DATABASE_URL: postgresql://gymtracker:password@postgres:5432/gymtracker
      JWT_SECRET: your-secret-key
    ports:
      - "3000:3000"
    volumes:
      - ./backend:/app
      - /app/node_modules

  admin:
    build: ./admin
    depends_on:
      - backend
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:3000
    ports:
      - "3001:3000"
    volumes:
      - ./admin:/app
      - /app/node_modules

volumes:
  postgres-data:
```

---

## Research Summary

**All technology decisions finalized** ✅

**Key Technology Stack**:
- **Backend**: NestJS + Prisma + PostgreSQL + JWT
- **Mobile**: React Native + Context API + React Navigation
- **Admin**: Next.js 14 (App Router) + Tailwind CSS
- **Monorepo**: pnpm workspaces
- **Validation**: class-validator (backend), TypeScript types (shared)
- **Container**: Docker + Docker Compose

**No outstanding technical questions** - Ready for Phase 1 (Data Model & Contracts)
