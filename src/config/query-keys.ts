/**
 * Centralized query keys for React Query
 *
 * This file helps maintain consistency and type safety for React Query cache keys.
 * Add your own query keys here as you build features.
 *
 * @example
 * ```typescript
 * // Using in a query
 * const { data } = useQuery({
 *   queryKey: queryKeys.profile.detail(userId),
 *   queryFn: () => fetchUserProfile(userId)
 * });
 * ```
 */

export const queryKeys = {
  // Auth keys
  auth: {
    session: ['auth', 'session'] as const,
    user: ['auth', 'user'] as const,
  },

  // User profile keys
  profile: {
    all: ['profile'] as const,
    detail: (userId: string) => ['profile', userId] as const,
  },

  // Add your own query keys here following the same pattern
  // Example:
  // posts: {
  //   all: ['posts'] as const,
  //   detail: (postId: string) => ['posts', postId] as const,
  //   byUser: (userId: string) => ['posts', 'user', userId] as const,
  // },
} as const;
