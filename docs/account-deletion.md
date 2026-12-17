# Account Deletion

## Current client workflow

The **Delete All Account Data** action is implemented by `deleteCurrentUserAccount(user)` in `src/firebase/userService.ts`.

Preconditions:
- A Firebase Authentication user must be active.
- The active UID must match the supplied user UID.
- The account must have Google sign-in linked.
- Google reauthentication must succeed before any cloud data is deleted.

Current sequence:
1. Reauthenticate with Google using Firebase `reauthenticateWithPopup`.
2. Delete all documents from `users/{uid}/checklists` in batches of at most 450.
3. Delete all documents from `users/{uid}/briefs` in batches of at most 450.
4. Delete `users/{uid}`.
5. Delete the Firebase Authentication account using `deleteUser`.

Child collections are deleted before the parent profile because the Firestore rules require the parent profile to exist for child-document deletion. The orchestration is isolated behind `runAccountDeletion()` and injected operations so the coordinator can be replaced without rewriting the account-controls UI.

## Current guarantees and limitations

- Reauthentication cancellation or failure stops the workflow before Firestore deletion.
- A Firestore cleanup failure prevents the client from attempting Auth deletion.
- An Auth deletion failure is surfaced as partial completion without exposing provider error details.
- The operation is **not atomic**. Firestore and Firebase Authentication do not share a transaction boundary.
- The browser is the coordinator. Closing the tab, losing connectivity, or losing the active session can interrupt the workflow.
- There is no durable deletion-job record, automatic retry, server-side reconciliation, or completion receipt.
- A second active session can potentially write while the first session is deleting records. The client drains each collection before deleting the profile, but there is no server-side tombstone that blocks concurrent writes. A late write could leave an orphaned subcollection document.
- The client currently knows only the `checklists` and `briefs` subcollections. Any future user-owned subcollection must be added to deletion coverage or handled by the backend's recursive cleanup.
- The current client flow supports Google-linked accounts only.

The current implementation is suitable only as a best-effort client workflow with the limitations above. It must not be described as atomic or guaranteed.

## Target architecture for trusted backend support

Implement a server-owned deletion coordinator (for example, a Firebase callable/HTTPS function using the Admin SDK) with a durable job document outside the user profile:

`accountDeletionJobs/{uid}`

The job collection must not be readable or writable by ordinary clients. Suggested state:

- `uid` — target account UID.
- `status` — `requested`, `blocking_writes`, `deleting_firestore`, `deleting_auth`, `completed`, or `failed_retryable`.
- `requestedAt`, `updatedAt`, `completedAt`.
- `attemptCount` and `nextAttemptAt`.
- `lastFailureCode` — allow-listed operational category only; never raw exception text or user data.
- `schemaVersion` — deletion workflow version.

### Required sequence

1. Require a valid Firebase ID token and recent-authentication evidence. The client must reauthenticate with its linked provider before requesting deletion; the backend must independently validate the token and UID.
2. Create or resume the idempotent deletion job for that UID.
3. Set a server-owned deletion tombstone before cleanup. Update Firestore rules so all client creates/updates are denied when the tombstone exists. Keep the job/tombstone outside `users/{uid}` so deleting the profile cannot remove the job.
4. Disable the Auth account and revoke refresh tokens where supported to prevent new sign-ins and refreshes. Already-issued ID tokens can remain valid until their normal expiry (typically up to one hour), so this step is not an immediate session kill. The Firestore tombstone/rules check must block writes from existing tokens immediately.
5. Use the Admin SDK to enumerate and recursively delete all user-owned Firestore data, including future subcollections. Do not depend on client rules for cleanup.
6. Verify that no user-owned documents remain. Retry transient failures from durable job state.
7. Delete the Firebase Authentication user only after Firestore cleanup has been verified.
8. Persist a minimal completion receipt and retain it only for a documented operational/audit retention period. Do not retain profile content or clinical notes in the job.
9. Provide a narrowly scoped status endpoint so the user can safely close the browser and later check completion. Because the Auth account may already be disabled or deleted, return a short-lived, unguessable job receipt before disabling the account; accept it only for status retrieval, never for arbitrary UID access or data mutation. Keep the durable worker retrying independently of the client.

### Backend safety requirements

- Idempotent: repeated requests for the same UID resume the existing job rather than create competing workflows.
- Concurrency-safe: only one active deletion job per UID; use transaction/lease semantics for worker ownership.
- Retryable: distinguish transient Firestore/Auth failures from permanent authorization or configuration failures.
- Observable: structured logs use operation IDs and allow-listed error codes, not email, profile contents, document paths, or raw provider errors.
- Least privilege: backend service identity has only the required Auth and Firestore administrative permissions.
- Abuse-resistant: enforce authentication, recent sign-in, rate limits, and request ownership.
- Testable: cover retries, duplicate requests, concurrent requests, worker interruption, partial cleanup, Auth deletion failure, and unknown future subcollections.

## Migration approach

1. Keep `runAccountDeletion()` as the UI-facing boundary, but replace the injected client operations with a backend request/status adapter when the backend is ready.
2. Add the tombstone check to Firestore rules before enabling backend deletion in production.
3. Deploy the backend and rules together; do not deploy a tombstone check without the service that creates and clears/retains tombstones.
4. Run acceptance tests against a disposable account and verify Firestore absence, Auth absence, retry behaviour, and status reporting.
5. Remove the legacy client-side bulk-deletion path only after the backend workflow is verified.

## Production acceptance test

Use a dedicated test account and disposable data. Verify:
- Google reauthentication is required.
- Cancellation leaves all data intact.
- A successful request blocks new writes immediately.
- The backend deletes all current and test-only future subcollections.
- Duplicate requests do not create duplicate jobs or inconsistent state.
- An interrupted worker resumes and completes.
- Auth deletion occurs only after Firestore verification.
- The final status is `completed`, and both Firestore and Authentication records are absent.

## Existing production verification

- Date: 2026-12-16
- Scope: deployed client workflow, Google-linked test account only.
- Firebase Authentication deletion: confirmed by project owner.
- Cloud Firestore deletion: confirmed by project owner.
- Result: PASS for the tested account and deployed build.
- This does not verify backend coordination, concurrent-session handling, retries, or other authentication providers.
