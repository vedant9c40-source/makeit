# Make It - Next.js App

A modern Next.js application with TypeScript, Tailwind CSS, Better Auth, and Neon PostgreSQL.

## Features

- ⚡ Next.js 14 with App Router
- 🔷 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 🔐 Better Auth for authentication
- 🗄️ Neon PostgreSQL database
- 📦 Drizzle ORM for database queries

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Neon PostgreSQL database (sign up at [neon.tech](https://neon.tech))

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Set up environment variables:
```bash
cp env.example .env.local
```

3. Update `.env.local` with your configuration:
   - `DATABASE_URL`: Your Neon PostgreSQL connection string
   - `BETTER_AUTH_SECRET`: A secure random string (at least 32 characters)
   - `BETTER_AUTH_URL`: Your application URL (http://localhost:3000 for development)
   - `NEXT_PUBLIC_APP_URL`: Your public application URL

4. Set up your Neon database:
   - Sign up at [neon.tech](https://neon.tech) if you haven't already
   - Create a new project
   - Copy your connection string to the `DATABASE_URL` in `.env.local`
   - The database tables will be automatically created when you first run the app

5. Generate a secret for Better Auth:
   ```bash
   # You can use this command to generate a random secret (Node.js required)
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Add the output to `BETTER_AUTH_SECRET` in your `.env.local` file.

6. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

- `/` - Home page with navigation links
- `/login` - Sign in and sign up page
- `/dashboard` - Protected dashboard page (requires authentication)

## Authentication Features

- Email/password authentication
- Session management
- Protected routes
- Client and server-side auth helpers

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── api/                  # API routes
│   │   └── auth/             # Better Auth API routes
│   │       └── [...all]/     # Catch-all auth route
│   ├── dashboard/            # Protected dashboard page
│   ├── login/                # Login/signup page
│   ├── globals.css           # Global styles with Tailwind
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/               # React components
│   └── auth/                 # Authentication components
│       ├── sign-in-form.tsx  # Sign in form component
│       └── sign-up-form.tsx  # Sign up form component
├── lib/                      # Utility libraries
│   ├── auth.ts               # Better Auth configuration (server)
│   ├── auth-client.ts        # Better Auth client configuration
│   ├── auth-server.ts        # Server-side auth helpers
│   ├── db.ts                 # Database connection
│   └── schema.ts             # Database schema
├── middleware.ts             # Next.js middleware for auth
├── env.example               # Environment variables example
└── package.json              # Dependencies

```

## Authentication

Better Auth is configured with email/password authentication. The auth routes are available at `/api/auth/*`.

### Available Auth Endpoints

- `POST /api/auth/sign-up` - Register a new user
- `POST /api/auth/sign-in` - Sign in with email/password
- `POST /api/auth/sign-out` - Sign out
- `GET /api/auth/session` - Get current session

## Database

This project uses Neon PostgreSQL with Drizzle ORM. The database connection is configured in `lib/db.ts`.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Better Auth Documentation](https://better-auth.com)
- [Neon Documentation](https://neon.tech/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

