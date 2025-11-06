# Next.js 15 + Supabase Auth Template

A production-ready authentication template built with Next.js 15, Supabase, and Clean Architecture principles. Start your next project with secure authentication already configured.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourusername%2Fnextjs-supabase-auth-template)

## ✨ Features

- ✅ **Supabase Authentication** - Email/password with email confirmation
- ✅ **Server Actions** - Secure auth operations with Next.js Server Actions
- ✅ **PKCE Flow** - Server-side token exchange for email confirmation
- ✅ **Password Reset** - Complete forgot password flow
- ✅ **Protected Routes** - Automatic route protection with proxy middleware
- ✅ **Clean Architecture** - Well-organized, maintainable code structure
- ✅ **TypeScript** - Full type safety with strict mode
- ✅ **TailwindCSS + Shadcn/UI** - Beautiful, accessible components
- ✅ **ESLint + Prettier + Husky** - Code quality tools pre-configured
- ✅ **Vercel Ready** - Optimized for Vercel deployment

---

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Detailed Setup](#detailed-setup)
  - [1. GitHub Setup](#1-github-setup)
  - [2. Supabase Setup](#2-supabase-setup)
  - [3. Environment Variables](#3-environment-variables)
  - [4. Local Development](#4-local-development)
  - [5. Vercel Deployment](#5-vercel-deployment)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Architecture Overview](#architecture-overview)
- [Authentication](#authentication)
- [Customization Guide](#customization-guide)
- [Scripts Reference](#scripts-reference)
- [Troubleshooting](#troubleshooting)
- [Resources](#resources)
- [License](#license)

---

## Prerequisites

Before you begin, ensure you have:

- **Node.js** 20.x or higher ([Download](https://nodejs.org/))
- **npm** 10.x or higher (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **GitHub Account** ([Sign up](https://github.com/signup))
- **Supabase Account** ([Sign up](https://supabase.com/))
- **Vercel Account** ([Sign up](https://vercel.com/signup))

```bash
# Verify installations
node --version  # Should be v20.x or higher
npm --version   # Should be 10.x or higher
git --version
```

---

## Quick Start

Get up and running in 5 minutes:

1. **Use this template on GitHub** (click "Use this template" button)
2. **Clone your new repository**

```bash
git clone https://github.com/yourusername/your-app-name.git
cd your-app-name
```

3. **Install dependencies**

```bash
npm install
```

4. **Set up Supabase** (see [detailed instructions](#2-supabase-setup))
5. **Run development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app!

---

## Detailed Setup

### 1. GitHub Setup

#### Option A: Use as Template (Recommended)

1. Click the **"Use this template"** button at the top of this repository
2. Choose **"Create a new repository"**
3. Name your repository and choose visibility (public/private)
4. Click **"Create repository"**
5. Clone your new repository:

```bash
git clone https://github.com/yourusername/your-app-name.git
cd your-app-name
```

#### Option B: Clone Directly

```bash
git clone https://github.com/yourusername/nextjs-supabase-auth-template.git your-app-name
cd your-app-name
rm -rf .git
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-app-name.git
git push -u origin main
```

#### Install Dependencies

```bash
npm install
```

---

### 2. Supabase Setup

#### Step 1: Create a Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Click **"New Project"**
3. Choose your organization
4. Fill in project details:
   - **Name**: Your app name
   - **Database Password**: Save this securely
   - **Region**: Choose closest to your users
5. Click **"Create new project"** and wait for setup to complete (~2 minutes)

#### Step 2: Run Database Migrations

1. In your Supabase project, navigate to **SQL Editor** (left sidebar)
2. Run each migration file in order:

**Migration 1: Initial Schema**

- Click **"New query"**
- Copy contents of `supabase/migrations/001_initial_schema.sql`
- Paste into editor
- Click **"Run"**
- Verify: "Success. No rows returned"

**Migration 2: RLS Policies**

- Click **"New query"**
- Copy contents of `supabase/migrations/002_rls_policies.sql`
- Paste into editor
- Click **"Run"**
- Verify: "Success. No rows returned"

**Migration 3: User Profile Trigger**

- Click **"New query"**
- Copy contents of `supabase/migrations/003_create_user_profile_trigger.sql`
- Paste into editor
- Click **"Run"**
- Verify: "Success. No rows returned"

#### Step 3: Configure Email Templates

1. Navigate to **Authentication > Email Templates** in Supabase dashboard

**Confirm Signup Template:**

- Click **"Confirm signup"**
- Replace the confirmation link with:

```
{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/dashboard
```

**Reset Password Template:**

- Click **"Reset password"**
- Replace the confirmation link with:

```
{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/reset-password/confirm
```

#### Step 4: Configure Redirect URLs

1. Navigate to **Authentication > URL Configuration**
2. Add these redirect URLs:

**Site URL:** `http://localhost:3000` (for development)

**Redirect URLs:**

```
http://localhost:3000/**
http://localhost:3000/auth/confirm
https://yourdomain.com/**
https://yourdomain.com/auth/confirm
https://*.vercel.app/**
https://*.vercel.app/auth/confirm
```

#### Step 5: Get API Credentials

1. Navigate to **Project Settings > API**
2. Copy these values (you'll need them for environment variables):
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` ⚠️ **Keep secret!**

---

### 3. Environment Variables

#### Step 1: Create Local Environment File

```bash
cp .env.example .env.local
```

#### Step 2: Fill in Your Credentials

Edit `.env.local`:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

**Variable Explanations:**

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL (safe for client-side)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public anonymous key (safe for client-side)
- `SUPABASE_SERVICE_ROLE_KEY` - Admin key (NEVER expose to client-side!)
- `NEXT_PUBLIC_APP_URL` - Your application URL (localhost for dev, domain for prod)
- `NODE_ENV` - Environment (development/production)

⚠️ **Security Notes:**

- Never commit `.env.local` to git (already in `.gitignore`)
- Only variables prefixed with `NEXT_PUBLIC_` are safe for client-side
- Service role key must NEVER be exposed to the browser

---

### 4. Local Development

#### Start Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

#### Verify Setup

1. Visit [http://localhost:3000](http://localhost:3000)
2. Click **"Sign Up"**
3. Create a test account
4. Check your email for confirmation link
5. Click the confirmation link
6. You should be redirected to `/dashboard`

✅ **If you see the dashboard, everything is working correctly!**

---

### 5. Vercel Deployment

#### Step 1: Connect to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..." → "Project"**
3. Import your GitHub repository
4. Select your repository
5. Click **"Import"**

#### Step 2: Configure Environment Variables

In the Vercel project setup:

1. Under **"Environment Variables"**, add:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
NODE_ENV=production
```

2. Make sure to add them for **Production**, **Preview**, and **Development** environments

#### Step 3: Deploy

1. Click **"Deploy"**
2. Wait for deployment to complete (~2 minutes)
3. Click **"Visit"** to see your live site

#### Step 4: Update Supabase Redirect URLs

1. Go back to **Supabase Dashboard > Authentication > URL Configuration**
2. Update **Site URL** to your Vercel domain: `https://your-app.vercel.app`
3. Verify redirect URLs include your Vercel domain (wildcard `*.vercel.app` should cover it)

#### Step 5: Test Production Authentication

1. Visit your Vercel URL
2. Sign up with a new account
3. Confirm email
4. Verify you're redirected to dashboard

---

### 6. GitHub Actions (Optional)

This template includes pre-configured Git hooks but no GitHub Actions workflows. To add CI/CD:

#### Create Workflow File

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  lint-and-build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Format check
        run: npm run format:check

      - name: Build
        run: npm run build
```

#### Configure Secrets (if needed)

If your build needs environment variables:

1. Go to GitHub repository **Settings > Secrets and variables > Actions**
2. Add secrets for your build

---

## Project Structure

```
app/                        # Next.js App Router
├── (public)/               # Public routes (login, signup)
├── (protected)/            # Protected routes (dashboard)
├── actions/                # Server Actions
├── auth/confirm/           # Auth confirmation handler
└── layout.tsx              # Root layout

src/
├── presentation/           # UI layer (React)
│   ├── components/         # React components
│   ├── hooks/              # Custom hooks
│   └── providers/          # Context providers
├── application/            # Business logic layer
├── domain/                 # Core entities & validation
│   └── validation/         # Zod schemas
├── infrastructure/         # External services
│   ├── supabase/           # Supabase client & utilities
│   └── repositories/       # Data access repositories
├── config/                 # Configuration
│   ├── env.ts              # Type-safe environment variables
│   └── constants.ts        # App constants
└── shared/                 # Shared utilities
    └── utils/              # Helper functions

supabase/migrations/        # Database migrations
docs/                       # Additional documentation
```

### Architecture Layers

The template follows **Clean Architecture** principles:

```
┌──────────────────────────────────────┐
│  Presentation (React, Next.js)      │
│  ↓ uses                              │
│  Application (Business Logic)       │
│  ↓ uses                              │
│  Domain (Entities, Validation)      │
│  ↑ implements                        │
│  Infrastructure (Supabase, APIs)    │
└──────────────────────────────────────┘
```

**Key Rule:** Dependencies only point inward. Presentation → Application → Domain.

**Learn more:** See [Architecture Guidelines](./.cursor/rules/architecture.mdc)

---

## Development Workflow

### Daily Development

```bash
# Start development server
npm run dev

# In another terminal, watch for type errors
npx tsc --watch
```

### Before Committing

```bash
# Format and lint your code
npm run format
npm run lint:fix

# Build to check for errors
npm run build
```

Pre-commit hooks (via Husky) will automatically:

- Format staged files with Prettier
- Lint staged files with ESLint
- Block commits if there are errors

### Creating Features

1. **Create a feature branch**

```bash
git checkout -b feature/your-feature-name
```

2. **Make your changes** following the architecture guidelines

3. **Test your changes locally**

```bash
npm run dev
```

4. **Commit your changes**

```bash
git add .
git commit -m "feat: your feature description"
```

5. **Push and create Pull Request**

```bash
git push origin feature/your-feature-name
```

### Commit Message Format

Use conventional commits:

```
feat: add new feature
fix: resolve bug
perf: improve performance
docs: update documentation
style: formatting changes
refactor: code refactoring
test: add tests
chore: maintenance tasks
```

---

## Architecture Overview

### Clean Architecture Principles

1. **Dependency Rule** - Outer layers depend on inner layers, never reverse
2. **Framework Independence** - Domain and application layers have no framework dependencies
3. **Testability** - Business logic is testable without UI or database
4. **Layer Isolation** - Each layer has clear responsibilities

### Where to Add Your Features

| Feature Type      | Location                           | Example              |
| ----------------- | ---------------------------------- | -------------------- |
| UI Components     | `src/presentation/components/`     | New page components  |
| Business Logic    | `src/application/`                 | Use cases, workflows |
| Data Models       | `src/domain/model/`                | Entity types         |
| Validation        | `src/domain/validation/`           | Zod schemas          |
| Database Access   | `src/infrastructure/repositories/` | Data repositories    |
| External Services | `src/infrastructure/services/`     | Third-party APIs     |

**Detailed guides:**

- [Architecture Guidelines](./.cursor/rules/architecture.mdc)
- [TypeScript Patterns](./.cursor/rules/typescript.mdc)
- [React Patterns](./.cursor/rules/react.mdc)

---

## Authentication

### How It Works

1. **User submits form** (login/signup/reset password)
2. **Form validates** with Zod schema (client-side)
3. **Server Action** validates again (server-side)
4. **Supabase Auth** handles authentication
5. **Email sent** with secure confirmation link
6. **Token exchange** happens server-side via `/auth/confirm`
7. **Session established** and user redirected

### Authentication Flows

#### Login Flow

1. User enters credentials → `/login`
2. Form submits to `loginAction` Server Action
3. Server validates and authenticates
4. On success: redirect to `/dashboard`

#### Signup Flow

1. User fills form → `/signup`
2. Form submits to `signupAction`
3. Server creates account and sends confirmation email
4. User clicks email link → `/auth/confirm?token_hash=XXX&type=email&next=/dashboard`
5. Server exchanges token and redirects to dashboard

#### Password Reset Flow

1. User requests reset → `/reset-password`
2. Server sends reset email
3. User clicks link → `/auth/confirm?token_hash=XXX&type=recovery&next=/reset-password/confirm`
4. User enters new password
5. Password updated, redirect to login

### Security Features

- ✅ Server-side token exchange (PKCE flow)
- ✅ Secure Server Actions (no client-side auth utilities)
- ✅ Automatic session refresh (proxy middleware)
- ✅ Protected routes (automatic redirects)
- ✅ Email confirmation required
- ✅ Row Level Security (RLS) in database

**Detailed documentation:** [docs/AUTH_FLOW.md](./docs/AUTH_FLOW.md)

---

## Customization Guide

### 1. Update Branding

**App Name:**

Edit `src/config/constants.ts`:

```typescript
export const APP_NAME = 'Your App Name' as const;
export const APP_DESCRIPTION = 'Your app description' as const;
```

**Logo Images:**

Replace logo files in `public/images/logo/`:

- Add your logo (recommended size: 800x200px for text logo)
- Add your icon (recommended size: 512x512px for app icon)

Update references in `src/presentation/components/authentication/AuthFormContainer.tsx`

**Colors & Theme:**

Edit `app/globals.css` to customize Tailwind colors:

```css
@layer base {
  :root {
    --primary: /* your brand color */;
    /* ... other color variables */
  }
}
```

### 2. Add Your Features

**Create a new feature:**

1. **Define entity** in `src/domain/model/YourEntity.ts`
2. **Create validation** in `src/domain/validation/yourEntity.schema.ts`
3. **Add use case** in `src/application/yourFeature/yourAction.usecase.ts`
4. **Create repository** in `src/infrastructure/repositories/`
5. **Build UI** in `src/presentation/components/`
6. **Add route** in `app/(protected)/your-route/page.tsx`

### 3. Database Changes

**Add new table:**

1. Create migration file: `supabase/migrations/00X_your_table.sql`
2. Define table schema with RLS policies
3. Run migration in Supabase SQL Editor
4. Create TypeScript types in `src/infrastructure/supabase/types.ts`
5. Create repository for data access

**Example:**

```sql
-- 004_posts_table.sql
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own posts"
    ON posts FOR SELECT
    USING (auth.uid() = user_id);
```

### 4. Add Protected Routes

Create new pages in `app/(protected)/`:

```typescript
// app/(protected)/posts/page.tsx
import { createClient } from '@/src/infrastructure/supabase/server';
import { redirect } from 'next/navigation';

export default async function PostsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Your page content
  return <div>Protected Posts Page</div>;
}
```

---

## Scripts Reference

| Command                | Description                               |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start development server (localhost:3000) |
| `npm run build`        | Build for production                      |
| `npm run start`        | Start production server                   |
| `npm run lint`         | Lint code with ESLint                     |
| `npm run lint:fix`     | Auto-fix linting issues                   |
| `npm run format`       | Format code with Prettier                 |
| `npm run format:check` | Check formatting without modifying        |

---

## Troubleshooting

### Common Issues

#### Environment Variables Not Loading

**Problem:** Changes to `.env.local` not reflected

**Solution:**

```bash
# Stop dev server (Ctrl+C)
rm -rf .next
npm run dev
```

#### Email Confirmation Not Working

**Problem:** Clicking email link shows error

**Solution:**

1. Verify email template URLs in Supabase dashboard match:
   - Signup: `/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/dashboard`
   - Reset: `/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/reset-password/confirm`
2. Check redirect URLs include your domain
3. Verify `NEXT_PUBLIC_APP_URL` is correct

#### Database Errors

**Problem:** RLS policy errors or missing tables

**Solution:**

1. Verify all migrations ran successfully in Supabase SQL Editor
2. Check RLS is enabled: **Authentication > Policies**
3. Test queries with service role key (bypasses RLS) to debug

#### Port Already in Use

**Problem:** Port 3000 is already in use

**Solution:**

```bash
# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

**More help:** [docs/TROUBLESHOOTING.md](./docs/TROUBLESHOOTING.md)

---

## Resources

### Documentation

- **Project Guides:**
  - [Architecture Guidelines](./.cursor/rules/architecture.mdc)
  - [TypeScript Patterns](./.cursor/rules/typescript.mdc)
  - [React Best Practices](./.cursor/rules/react.mdc)
  - [Form Patterns](./.cursor/rules/forms.mdc)
  - [Supabase & Database](./.cursor/rules/supabase-database.mdc)
  - [Authentication Flow](./docs/AUTH_FLOW.md)
  - [Database Branching](./docs/BRANCHING.md)

### External Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Shadcn/UI Documentation](https://ui.shadcn.com/)

---

## License

MIT License - feel free to use this template for your projects!

---

## 🚀 Ready to Build?

You now have a production-ready authentication system! Start adding your features:

1. **Define your data models** in `src/domain/model/`
2. **Create business logic** in `src/application/`
3. **Build your UI** in `src/presentation/components/`
4. **Add routes** in `app/(protected)/`

Need help? Check the [Architecture Guidelines](./.cursor/rules/architecture.mdc) or open an issue on GitHub.

**Happy coding! 🎉**
