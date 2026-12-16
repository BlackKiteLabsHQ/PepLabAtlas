# Account Deletion

## Purpose

The **Delete All Account Data** action removes the current user's Firestore records and Firebase Authentication account. The current implementation supports users linked to Google sign-in.

## Implementation

The workflow is implemented by `deleteCurrentUserAccount(user)` in `src/firebase/userService.ts` and invoked by the account controls in `src/components/ClinicianBriefView.tsx`.

### Preconditions

- There must be an active Firebase Authentication user.
- The active user UID must match the user passed to the deletion function.
- The account must have the `google.com` provider linked.

### Deletion sequence

1. Reauthenticate the user with Google using Firebase `reauthenticateWithPopup`.
2. If the popup is cancelled or reauthentication fails, stop. No Firestore data is deleted.
3. Delete documents in the user's `checklists` subcollection in batches.
4. Delete documents in the user's `briefs` subcollection in batches.
5. Delete the parent `users/{uid}` profile document.
6. Delete the Firebase Authentication account using Firebase `deleteUser`.

The child collections are deleted before the parent profile because the Firestore Security Rules require the parent profile to exist while child records are being deleted.

## Limitations and failure handling

- **Google provider only:** Accounts not linked to Google are rejected by this client-side workflow and the user is instructed to contact support.
- **Recent authentication:** Firebase requires recent authentication for account deletion. Google reauthentication is therefore performed before Firestore deletion.
- **Not an atomic transaction:** Firestore and Firebase Authentication are separate services and this client-only application has no trusted server-side deletion coordinator. The tested orchestration deletes Firestore data first and does not attempt Auth deletion if Firestore cleanup fails. If Firestore deletion succeeds but Auth deletion fails, the application reports partial completion without exposing provider error details. The user can sign in again and retry; cleanup tolerates already-absent Firestore documents. A truly coordinated workflow requires a trusted backend and durable deletion-job state.
- **Verification:** A success message alone is not sufficient evidence. Confirm the Authentication user and Firestore records are both absent.

## Production acceptance test

Use a dedicated test account and disposable test data.

1. Sign in with Google and accept the current consent prompt.
2. Create at least one checklist entry and one saved clinician brief.
3. Select **Delete All Account Data** and confirm.
4. Complete Google reauthentication.
5. Verify the user no longer appears in Firebase Console under **Authentication → Users**.
6. Verify that Firestore no longer contains `users/{uid}`, including its `checklists` and `briefs` subcollections.
7. Record the deployed build/revision and the observed result.

## Production verification record

- **Date:** 2026-12-16
- **Build:** Latest production build uploaded by the project owner.
- **Firebase Authentication:** Account deletion confirmed by the project owner.
- **Cloud Firestore:** User data deletion confirmed by the project owner.
- **Result:** PASS — end-to-end deletion verified for the tested Google-linked account.
- **Scope:** This verification does not establish support for authentication providers other than Google.
