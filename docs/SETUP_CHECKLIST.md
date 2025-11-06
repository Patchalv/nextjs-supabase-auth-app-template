# Setup Checklist

Use this checklist to set up your project from the template. Check off each item as you complete it.

## 📋 Initial Setup

### GitHub Repository

- [ ] Create repository from template or clone directly
- [ ] Clone repository to local machine
- [ ] Install dependencies with `npm install`

### Supabase Project

- [ ] Create new Supabase project
- [ ] Save database password securely
- [ ] Wait for project setup to complete

### Database Migrations

- [ ] Run migration 001_initial_schema.sql in SQL Editor
- [ ] Run migration 002_rls_policies.sql in SQL Editor
- [ ] Run migration 003_create_user_profile_trigger.sql in SQL Editor
- [ ] Verify all migrations completed successfully

### Email Configuration

- [ ] Configure "Confirm signup" email template with correct URL
- [ ] Configure "Reset password" email template with correct URL
- [ ] Verify email templates include correct `token_hash` parameters

### Authentication Configuration

- [ ] Add localhost redirect URL: `http://localhost:3000/**`
- [ ] Add localhost auth confirm URL: `http://localhost:3000/auth/confirm`
- [ ] Set Site URL to `http://localhost:3000`

### API Credentials

- [ ] Copy Project URL from Supabase dashboard
- [ ] Copy anon/public key from Supabase dashboard
- [ ] Copy service_role key from Supabase dashboard ⚠️ Keep secret!

### Environment Variables

- [ ] Create `.env.local` file from `.env.example`
- [ ] Add `NEXT_PUBLIC_SUPABASE_URL`
- [ ] Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Add `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Add `NEXT_PUBLIC_APP_URL=http://localhost:3000`
- [ ] Add `NODE_ENV=development`
- [ ] Verify `.env.local` is in `.gitignore`

---

## 🧪 Local Testing

### Development Server

- [ ] Start dev server with `npm run dev`
- [ ] Visit http://localhost:3000
- [ ] Verify landing page loads without errors
- [ ] Check browser console for errors

### Authentication Testing

- [ ] Navigate to `/signup`
- [ ] Create test account with valid email
- [ ] Verify "Check your email" message appears
- [ ] Check email inbox (and spam folder)
- [ ] Click confirmation link in email
- [ ] Verify redirect to `/dashboard`
- [ ] Verify you're logged in
- [ ] Test logout functionality
- [ ] Log back in with same credentials
- [ ] Test password reset flow

### Error Handling

- [ ] Test signup with invalid email format
- [ ] Test signup with weak password
- [ ] Test signup with mismatched passwords
- [ ] Test login with wrong credentials
- [ ] Verify error messages display correctly

---

## 🚀 Vercel Deployment

### Connect Project

- [ ] Go to Vercel dashboard
- [ ] Import GitHub repository
- [ ] Select repository from list

### Configure Environment Variables

- [ ] Add `NEXT_PUBLIC_SUPABASE_URL` (Production)
- [ ] Add `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Production)
- [ ] Add `SUPABASE_SERVICE_ROLE_KEY` (Production)
- [ ] Add `NEXT_PUBLIC_APP_URL` with Vercel domain (Production)
- [ ] Add `NODE_ENV=production` (Production)
- [ ] Copy variables to Preview environment
- [ ] Copy variables to Development environment

### Deploy

- [ ] Click "Deploy" button
- [ ] Wait for deployment to complete
- [ ] Visit deployment URL
- [ ] Verify site loads correctly

### Production Configuration

- [ ] Update Supabase Site URL to Vercel domain
- [ ] Add Vercel domain to redirect URLs: `https://your-app.vercel.app/**`
- [ ] Add Vercel auth confirm URL: `https://your-app.vercel.app/auth/confirm`
- [ ] Verify wildcard `https://*.vercel.app/**` is in redirect URLs

### Production Testing

- [ ] Sign up with new email on production site
- [ ] Verify confirmation email received
- [ ] Click confirmation link
- [ ] Verify redirect works on production
- [ ] Test login/logout on production
- [ ] Test password reset on production

---

## 🎨 Customization (Optional)

### Branding

- [ ] Update `APP_NAME` in `src/config/constants.ts`
- [ ] Update `APP_DESCRIPTION` in `src/config/constants.ts`
- [ ] Replace logo files in `public/images/logo/`
- [ ] Update logo references in `AuthFormContainer.tsx`
- [ ] Customize colors in `app/globals.css`

### Documentation

- [ ] Update README.md with your project details
- [ ] Update repository description on GitHub
- [ ] Add your project-specific documentation

### Git Configuration

- [ ] Update git remote if needed
- [ ] Update repository links in README
- [ ] Add GitHub repository description
- [ ] Add relevant topics/tags to repository

---

## ✅ Final Verification

### Code Quality

- [ ] Run `npm run lint` - no errors
- [ ] Run `npm run format:check` - all files formatted
- [ ] Run `npm run build` - builds successfully

### Security Checklist

- [ ] `.env.local` is in `.gitignore`
- [ ] No secrets committed to git
- [ ] Service role key never used in client-side code
- [ ] RLS policies enabled on all tables
- [ ] Email confirmation required for signup

### Documentation Review

- [ ] README updated with project-specific info
- [ ] Setup instructions tested and accurate
- [ ] Architecture guidelines reviewed
- [ ] Team onboarding documentation ready

### Deployment Verification

- [ ] Production site accessible
- [ ] All auth flows work on production
- [ ] Error pages display correctly
- [ ] Performance is acceptable (test with Lighthouse)
- [ ] SEO meta tags configured

---

## 🎉 You're Ready!

Congratulations! Your authentication system is fully set up and ready for development.

### Next Steps

1. **Start building features** - Add your business logic
2. **Set up CI/CD** - Configure GitHub Actions if needed
3. **Add monitoring** - Set up error tracking (Sentry, etc.)
4. **Configure analytics** - Add analytics if required
5. **Plan database schema** - Design your data models
6. **Build your app!** 🚀

### Need Help?

- Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for common issues
- Review [AUTH_FLOW.md](./AUTH_FLOW.md) for authentication details
- See [Architecture Guidelines](../.cursor/rules/architecture.mdc) for code organization
- Open an issue on GitHub if you're stuck

Happy coding! 🎉
