# Security Spec — Slumparen-v2 (`app_config/more_apps`)

## Data Invariants
1. **Default Deny**: Every Firestore path outside `/app_config/more_apps` is denied for both read and write.
2. **Public Read / Admin Write**: `/app_config/more_apps` may be read publicly (`allow read: if true;`), but writes (`create`, `update`, `delete`) are strictly restricted to `isAdmin()`.
3. **Verified Admin Identity**: `isAdmin()` requires `request.auth != null`, `request.auth.token.email_verified == true`, `request.auth.token.email is string`, and `request.auth.token.email.lower() == 'jerker70@gmail.com'`.
4. **No PII Leakage**: Publicly readable `app_config/more_apps` never stores admin emails or personal identifiers.
5. **Strict Schema & Bounds**:
   - Allowed keys: `['apps', 'buy_coffee', 'updatedAt']` (all required on create; `affectedKeys().hasOnly(['apps', 'buy_coffee', 'updatedAt'])` on update).
   - `buy_coffee` must be a `bool`.
   - `apps` must be a `list` with `size() <= 50` (and if non-empty, `apps[0]` must be a `map` containing valid required fields and types).
   - `updatedAt` must equal `request.time` on create and update.
6. **Android Safety**:
   - `isRunningInAndroidApp()` hides all `*.crazycamper.org` links, external Stripe donation URLs, and unapproved apps.
   - Only apps with `enabledOnPlay === true` AND a valid `https://play.google.com/...` URL are shown inside Android.
   - `buy_coffee` defaults to `false` and uses Digital Goods / Play Billing only when running inside Android TWA and explicitly enabled by admin.

## Dirty Dozen Adversarial Payloads (must return PERMISSION_DENIED)
1. Unauthenticated write to `app_config/more_apps`: `{ "apps": [], "buy_coffee": true, "updatedAt": "serverTimestamp" }`
2. Non-admin verified user (`other@example.com`) updating `buy_coffee: true`.
3. Spoofed admin email with `email_verified: false` (`jerker70@gmail.com`).
4. Write to arbitrary document `app_config/hacked` by authenticated user.
5. Write to `users/abc` or `admins/me` by authenticated user.
6. Shadow field injection on create: `{ "apps": [], "buy_coffee": false, "updatedAt": "serverTimestamp", "isVerified": true }`.
7. Shadow field injection on update: adding `"extraAdminKey": "x"`.
8. Type poisoning on `buy_coffee`: `{ "apps": [], "buy_coffee": "true", "updatedAt": "serverTimestamp" }`.
9. Type poisoning on `apps`: `{ "apps": "not-a-list", "buy_coffee": false, "updatedAt": "serverTimestamp" }`.
10. Unbounded array poisoning: `apps` with 51 entries (`size() > 50`).
11. Invalid `apps[0]` entry (not a map or missing `id`/`name`/`playStoreUrl`/`enabledOnPlay` or invalid `playStoreUrl` scheme like `javascript:alert(1)`).
12. Spoofed client timestamp (`updatedAt` != `request.time`).
