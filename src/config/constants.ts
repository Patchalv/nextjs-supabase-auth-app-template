/**
 * Application Constants
 *
 * Centralized location for all application-wide constants.
 * These are static values that don't change based on environment.
 *
 * @module config/constants
 *
 * Usage:
 * ```typescript
 * import { APP_NAME, ROUTES } from '@/src/config/constants';
 * ```
 */

// ------------------------------------------------------------------------------
// Application Metadata
// ------------------------------------------------------------------------------
export const APP_NAME = 'App Name' as const;
export const APP_DESCRIPTION =
  'Production-ready authentication template with Next.js 15, Supabase, and Clean Architecture' as const;
export const APP_VERSION = '1.0.0' as const;

// ------------------------------------------------------------------------------
// UI Configuration
// ------------------------------------------------------------------------------
export const UI = {
  /** Default theme */
  DEFAULT_THEME: 'system' as const,
  /** Available themes */
  THEMES: ['light', 'dark', 'system'] as const,
  /** Debounce delay for search input (ms) */
  SEARCH_DEBOUNCE_MS: 300,
  /** Toast notification duration (ms) */
  TOAST_DURATION_MS: 3000,
  /** Animation duration for transitions (ms) */
  ANIMATION_DURATION_MS: 200,
} as const;

// ------------------------------------------------------------------------------
// Route Paths
// ------------------------------------------------------------------------------
export const ROUTES = {
  // Public routes
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  RESET_PASSWORD: '/reset-password',
  RESET_PASSWORD_CONFIRM: '/reset-password/confirm',
  AUTH_CONFIRM: '/auth/confirm',
  ERROR: '/error',
  SIGNUP_SUCCESS: '/signup/success',

  // Protected routes
  DASHBOARD: '/dashboard',
} as const;

// ------------------------------------------------------------------------------
// Public Routes (for authentication proxy)
// ------------------------------------------------------------------------------
export const PUBLIC_ROUTES = [
  ROUTES.HOME, // '/'
  ROUTES.LOGIN, // '/login'
  ROUTES.SIGNUP, // '/signup'
  ROUTES.RESET_PASSWORD, // '/reset-password'
  ROUTES.RESET_PASSWORD_CONFIRM, // '/reset-password/confirm'
  ROUTES.AUTH_CONFIRM, // Auth confirmation handler (password reset, email verification)
  ROUTES.ERROR, // Error display page
  ROUTES.SIGNUP_SUCCESS, // Signup success confirmation page
] as const;

// ------------------------------------------------------------------------------
// Local Storage Keys
// ------------------------------------------------------------------------------
export const STORAGE_KEYS = {
  /** User's theme preference */
  THEME: 'app-theme',
  /** User's last viewed route */
  LAST_ROUTE: 'app-last-route',
} as const;
