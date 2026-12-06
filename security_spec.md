# Security Specification & Payload-First TDD

## 1. Data Invariants
1. **Identity Integrity**: Every `Celebration` and `PhotoMemory` document carries an immutable `ownerId` matching `request.auth.uid` at creation; every `GuestbookEntry` carries an immutable `authorId` matching `request.auth.uid` at creation.
2. **Verified Write Access**: All write operations (`create`, `update`, `delete`) require a signed-in Firebase user with `request.auth.token.email_verified == true`.
3. **Public Link Readability without PII**: Visitors opening the shared birthday link can read published `Celebration` records (`isPublished == true`) and public `PhotoMemory` / `GuestbookEntry` subcollection items (`isPublic == true`). No email addresses, phone numbers, or private PII are stored in any public document.
4. **Parent-Child Consistency**: `PhotoMemory` writes require the parent `Celebration` to exist and belong to the writer (or an admin). `GuestbookEntry` writes require either the canonical `twenty` celebration or an existing published parent celebration.
5. **Temporal & Structural Integrity**: `createdAt` and `updatedAt` must equal `request.time` on creation, `createdAt` and `ownerId`/`authorId` are immutable on update, shadow fields are rejected via strict `hasOnly()` checks, and all strings/IDs have strict upper length bounds.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Guestbook Create**: Unauthenticated user attempts to create `/celebrations/twenty/guestbook/g1` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoofing**: Authenticated user with `email_verified: false` (even with admin email) attempts to update `/celebrations/twenty` -> `PERMISSION_DENIED`.
3. **Identity Spoofing on Guestbook**: Authenticated user `uid_A` creates a `GuestbookEntry` with `authorId: "uid_B"` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Celebration**: Owner sends `{ ...validCelebration, isAdmin: true }` -> `PERMISSION_DENIED`.
5. **Shadow Field Injection on Guestbook**: Friend sends `{ ...validGuestbook, role: "moderator" }` -> `PERMISSION_DENIED`.
6. **ID Poisoning**: Writer attempts `create` at `/celebrations/twenty/guestbook/` with a 200-char ID or invalid characters (`../hack`) -> `PERMISSION_DENIED`.
7. **Denial of Wallet Oversized Message**: Friend sends a 5,000-character `message` in `GuestbookEntry` -> `PERMISSION_DENIED`.
8. **XSS / Invalid Image URL Scheme**: Owner tries `coverPhotoUrl: "javascript:alert(1)"` or `data:image/png;base64,...` -> `PERMISSION_DENIED`.
9. **Client-Forged Timestamp**: Writer sends `createdAt: new Date("2020-01-01")` instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
10. **Immutable Owner Tampering**: Owner attempts to update `ownerId` or `createdAt` on an existing celebration -> `PERMISSION_DENIED`.
11. **Cross-User Guestbook Modification**: User `uid_B` attempts to edit or delete a `GuestbookEntry` owned by `uid_A` -> `PERMISSION_DENIED`.
12. **Blanket Collection Scraping**: Unauthenticated user attempts to `list` unpublished `/celebrations` without `isPublished == true` -> `PERMISSION_DENIED`.
