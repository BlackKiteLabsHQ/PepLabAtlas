# PeptideLab Atlas

An educational pharmacology and supportive nutrition reference application.

## Requirements

- Bun (recommended) or a compatible Node.js package manager
- A Firebase project for Google sign-in and cloud-synced user data

## Local development

1. Install dependencies:

   ```bash
   bun install
   ```

2. Create a Firebase project at the Firebase console and register a Web app.

3. In Firebase Authentication, enable **Google** as a sign-in provider. Add the local development host and every production hostname to the authorized domains list.

4. Create a Cloud Firestore database. Review and deploy the repository's `firestore.rules` using the Firebase CLI or Firebase Console. The accompanying `firestore-schema.json` documents the application's data model; it is not a substitute for security rules.

5. Copy the example environment file and populate it with the configuration shown for your Firebase Web app:

   ```bash
   cp .env.example .env.local
   ```

   Set the `VITE_FIREBASE_*` values in `.env.local`. The Firestore database ID is optional and defaults to `(default)`.

6. Start the development server:

   ```bash
   bun run dev
   ```

   Create a production build with `bun run build`.

## Firebase configuration and security

Each deployment must supply its own Firebase project configuration through local environment variables. The repository intentionally contains no project-specific Firebase identifiers or credentials.

Firebase web API keys and the other `VITE_*` values are delivered to the browser and must be treated as public configuration, not secrets. Security must be enforced through Firebase Authentication, restrictive Firestore Security Rules, authorized domains, and (where appropriate) Firebase App Check. Never put Firebase service-account keys or other privileged server credentials in frontend environment variables.

If the environment is not configured, the application displays setup instructions instead of attempting Firebase operations.
