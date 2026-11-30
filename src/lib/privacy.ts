/**
 * Where privacy and data-protection enquiries go.
 *
 * This is also the studio's public contact address (see `contactEmail` in
 * `lib/content.ts`), so every build must set `NEXT_PUBLIC_PRIVACY_EMAIL`. The
 * UK GDPR requires a route for people to exercise their rights.
 */
export const privacyContactEmail = process.env.NEXT_PUBLIC_PRIVACY_EMAIL || "";
