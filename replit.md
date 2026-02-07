# Data Isolation and Privacy in Multi-Department Cloud Systems

## Overview

This is a full-stack web application demonstrating data isolation and privacy concepts in multi-department cloud systems. It's an educational project for cloud computing that showcases role-based access control (RBAC) where different departments (academics, exams, finance) can only access their own data, while an admin user can view all records. The app is branded as "SecureCloud – Enterprise Isolation."

The project uses a React frontend with a Node.js/Express backend, PostgreSQL for data storage, and implements session-based authentication with Passport.js.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (client/)
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management / Data Fetching**: TanStack React Query for server state
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming, custom professional blue theme
- **Animations**: Framer Motion for page transitions and interactive elements
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Build Tool**: Vite with React plugin
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend (server/)
- **Framework**: Express 5 on Node.js
- **Language**: TypeScript, run with `tsx` in development
- **Authentication**: Passport.js with Local Strategy, session-based auth using express-session
- **Password Hashing**: Node.js native `scrypt` with random salt
- **API Pattern**: REST endpoints under `/api/` prefix. Route definitions are shared between client and server via `shared/routes.ts` which includes Zod schemas for request/response validation
- **Development**: Vite dev server middleware for HMR; in production, static files served from `dist/public`

### Database (shared/schema.ts)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Push**: `npm run db:push` uses drizzle-kit to push schema changes
- **Tables**:
  - `users` — id (serial), username (unique text), password (text), role (text: 'admin' | 'academics' | 'exams' | 'finance')
  - `department_records` — id (serial), department (text), title (text), content (text), sensitivityLevel (text: 'public' | 'confidential' | 'restricted')
- **Validation**: drizzle-zod generates Zod schemas from table definitions (`insertUserSchema`, `insertRecordSchema`)
- **Connection**: Uses `pg.Pool` with `DATABASE_URL` environment variable

### Shared Code (shared/)
- `schema.ts` — Database table definitions and TypeScript types
- `routes.ts` — API contract definitions with Zod schemas for type-safe client-server communication

### Data Isolation Model
- Non-admin users only see records matching their department (enforced server-side via `getRecordsByDepartment`)
- Admin users can see all records across departments
- The storage interface (`IStorage`) in `server/storage.ts` provides the abstraction layer

### Build & Deployment
- **Dev**: `npm run dev` — runs tsx with Vite middleware for HMR
- **Build**: `npm run build` — runs custom build script that builds client with Vite and server with esbuild, outputting to `dist/`
- **Production**: `npm start` — runs compiled `dist/index.cjs`
- Server dependencies are selectively bundled (allowlist in `script/build.ts`) to reduce cold start times

### Key Pages
- `/` — Landing/home page with marketing content
- `/login` — Login form with predefined user credentials
- `/dashboard` — Role-based dashboard showing filtered department records (wrapped in Layout with sidebar navigation)

## External Dependencies

### Database
- **PostgreSQL** — Required. Connection via `DATABASE_URL` environment variable. Used through Drizzle ORM with `pg` driver and `connect-pg-simple` for session storage.

### Key NPM Packages
- **drizzle-orm** + **drizzle-kit** — ORM and migration tooling for PostgreSQL
- **express** v5 — HTTP server framework
- **passport** + **passport-local** — Authentication
- **express-session** — Session management
- **@tanstack/react-query** — Client-side data fetching and caching
- **zod** + **drizzle-zod** — Schema validation shared between client and server
- **framer-motion** — Frontend animations
- **wouter** — Client-side routing
- **shadcn/ui** components (Radix UI primitives) — Full component library

### Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (required)
- `SESSION_SECRET` — Secret for signing session cookies (falls back to `"default_secret_for_dev"` in development)

### Replit-Specific Integrations
- `@replit/vite-plugin-runtime-error-modal` — Runtime error overlay in development
- `@replit/vite-plugin-cartographer` — Dev-only Replit integration
- `@replit/vite-plugin-dev-banner` — Dev-only banner