# Firestore Security Specification — Asli Madura Affiliate & Google Auth

## 1. Access Matrix
- **`/admins/{adminId}`**:
  - `get`: Allowed only if `isValidId(adminId) && (isOwner(adminId) || isAdmin())`.
  - `list`, `create`, `update`, `delete`: Denied (`false`).
- **`/affiliates/{userId}`**:
  - `get`: Allowed only if `isValidId(userId) && (isOwner(userId) || isAdmin())`. Prevents PII (`email`, `bankAccountNumber`) leakage to other users.
  - `list`: Allowed only if `isSignedIn() && (resource.data.uid == request.auth.uid || isAdmin())`.
  - `create`: Allowed only if `isSignedIn() && isVerified() && isValidId(userId) && isOwner(userId) && isValidAffiliateCreate(incoming())`.
  - `update`: Allowed only if `isSignedIn() && isVerified() && isValidId(userId) && isValidAffiliateUpdate(incoming())` with immutable `uid`, `email`, `affiliateCode`, `createdAt`, server-enforced `updatedAt == request.time`, and strict role-based `diff().affectedKeys().hasOnly(...)`:
    - **Owner (`isOwner(userId)`)**: May only update `['displayName', 'photoURL', 'bankName', 'bankAccountNumber', 'bankAccountName', 'payoutRequested', 'updatedAt']` (cannot inflate `commissionRatePercent`, `pendingCommission`, or `paidCommission`).
    - **Admin (`isAdmin()`)**: May only update `['commissionRatePercent', 'totalClicks', 'totalConversions', 'pendingCommission', 'paidCommission', 'payoutRequested', 'updatedAt']`.
  - `delete`: Denied (`false`).

## 2. Invariants
- `uid == userId` and `uid == request.auth.uid` on creation.
- `commissionRatePercent` bounded between `1` and `50` (`10` on initial creation).
- `totalClicks`, `totalConversions`, `pendingCommission`, `paidCommission` must be `0` on creation and non-negative (`>= 0`) on update.
- `createdAt == request.time` on creation and immutable on update; `updatedAt == request.time` on both creation and update.
- All string fields strictly bounded in length (`size() <= ...`).
