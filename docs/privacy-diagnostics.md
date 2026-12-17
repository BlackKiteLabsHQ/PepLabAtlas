# Privacy and Diagnostics

## Diagnostic data minimization

Firestore diagnostics record only an allow-listed Firebase error code, operation type, and coarse resource category (`profile`, `checklist`, `briefs`, `account-data`, or `other`). They do not log or return raw exception messages, document paths, UIDs, email addresses, tenant identifiers, or authentication-provider details.

User-facing errors are generic and action-oriented. The application error boundary does not display raw exception text or log component state. Firebase Authentication deletion failures do not expose the raw provider error.

## Local guest data

When a visitor uses the Nutrition Tracker without signing in, tracker preferences, daily entries, and notes are stored in browser `localStorage` on that device/browser profile. The application does not encrypt this local data. Anyone who can access the browser profile may be able to read it. The tracker displays this disclosure to guests. Users should avoid entering highly sensitive information on shared devices. The Nutrition Tracker provides a Clear guest data control that removes its guest snapshot and resets the visible guest fields; clearing site storage also removes other local application preferences.

## Cloud data

Signed-in profiles, checklists, and clinician briefs are stored in Cloud Firestore and protected by Firebase Authentication and the deployed Firestore Security Rules. This application does not implement application-layer encryption or end-to-end encryption. Do not describe the cloud archive as app-encrypted.

## Bounded reads and complete exports

The live saved-brief workspace subscription is limited to the latest 50 records to avoid an unbounded listener. The full account export reads checklist and brief collections in ordered pages, so the export remains complete without a single unbounded collection read.

## Failed writes

Profile preference updates roll back the optimistic saved-compound selection if the Firestore write fails and show a generic error. Nutrition profile/checklist saves and saved-brief create/delete/export operations also surface safe failure messages rather than leaving rejected promises unhandled.

## Scope

These changes reduce diagnostic data exposure and improve user-facing failure handling. They do not constitute a penetration test, Firebase provider security audit, or verification of Firebase's platform-level encryption configuration.
