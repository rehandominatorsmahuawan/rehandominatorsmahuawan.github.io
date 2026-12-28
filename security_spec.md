# RDM Official Website — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny**: All paths are denied unless explicitly matched and permitted.
2. **Valid Document IDs**: Every single-document `get`, `create`, `update`, and `delete` enforces `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, length 1–128).
3. **Role-Based Admin Gate (`isAdmin()`)**: Administrative writes require an authenticated, verified Firebase user (`request.auth != null && request.auth.token.email_verified == true`) who either matches the bootstrapped owner email (`rehanalam7124517@gmail.com`) or has an active `role == 'admin'` record in `/Accounts/{request.auth.uid}`.
4. **No Self-Assigned Roles / Privilege Escalation**: `/Accounts/{uid}` is strictly readable only by the owner (`request.auth.uid == uid`) or an admin, listable only by admins, and writable only by admins.
5. **Strict Schema Blueprints on Create & Update**: Every `create` and `update` wraps validation with `isValid<Entity>(request.resource.data)` enforcing allowed keys (`hasOnly`), field types, string max lengths aligned with `firebase-blueprint.json`, bounded arrays (`size() <= MAX`) with element type checks, and numeric/boolean checks.
6. **Public Team Read Isolation**: Public non-PII cricket team data (`TeamPlayers`, `PlayerProfiles`, `Matches`, `News`, `Updates`, `Honours`, `Gallery`, `Socials`, `PlayerStats`, `Achievements`, `Availability`, `PlayingXI`, `TeamRecords`, `Tournaments`, `Opponents`, `BrandSettings`) is readable by the public website/app; `Accounts` (contains email/role PII) is strictly isolated to owner/admin.
7. **Zero Unauthenticated Mutations**: Unauthenticated users cannot create, update, or delete any document in any collection.
8. **Immutable & Server-Timestamp Integrity**: On `update`, `createdMs` cannot be altered once set, and `updatedAt` (when supplied) must equal `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Write to `TeamPlayers`**: `{ id: "RDM999", name: "Rogue", role: "Batsman", active: true }` with `auth = null`.
2. **Unauthenticated Delete on `Matches`**: `DELETE /Matches/match1` with `auth = null`.
3. **Self-Assigned Admin in `Accounts`**: Signed-in non-admin writes `{ role: "admin", active: true }` to `/Accounts/{theirUid}`.
4. **Email Spoofing Attack**: Signed-in user with `email: "rehanalam7124517@gmail.com"` and `email_verified: false` writes to `/News/n1`.
5. **Shadow Field Injection ("Ghost Field")**: Admin creates `/News/n1` with `{ title: "Hi", text: "Body", isVerified: true }`.
6. **ID Poisoning Attack**: Admin creates `/TeamPlayers/bad id$$with spaces` (fails `isValidId`).
7. **Oversized String / Resource Poisoning**: Admin creates `/News/n1` with `title` length 5000 (`> 240`).
8. **PII Leak (`Accounts` Get by Non-Owner)**: Signed-in player reads `/Accounts/otherUid`.
9. **PII Blanket List (`Accounts` List by Non-Admin)**: Signed-in player runs `list /Accounts`.
10. **Value Poisoning on Update**: Admin updates `/Availability/RDM001` with `{ status: "HACKED" }` (not in allowed enum).
11. **Array Flood Attack**: Admin creates `/PlayingXI/xi1` with `players` array of 50 items (`> 15`).
12. **Client Timestamp Tampering**: Admin creates `/News/n1` with `updatedAt: "2099-01-01T00:00:00Z"` (`!= request.time`).
