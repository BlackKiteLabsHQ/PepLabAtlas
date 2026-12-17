# PeptideLab Atlas

An educational pharmacology and supportive nutrition reference application.

![PeptideLab Atlas](docs/images/peplab-atlas.png)

> **Support BlackKite Labs:** If you find this project useful, consider [supporting independent development](https://donatr.ee/blackkitelabshq?utm_source=copy&utm_medium=share). Contributions help fund development hardware, AI tools and inference, and project hosting.

**Or scan to donate:**

<img src="docs/images/donatr-qr.png" alt="Donate to BlackKite Labs" width="160">

## Contents

- [Requirements](#requirements)
- [Project documentation](#project-documentation)
- [Security automation and maintenance](#security-automation-and-maintenance)
- [License](#license)
- [Get the source code](#get-the-source-code)
- [Install and run locally](#install-and-run-locally)
- [Create and configure Firebase](#create-and-configure-firebase)
- [Connect this application to Firebase](#connect-this-application-to-firebase)
- [Build for production](#build-for-production)
- [Deploy to shared web hosting over FTP](#deploy-to-shared-web-hosting-over-ftp)
- [Platform-independent deployment security](docs/deployment-security.md)
- [Account deletion behaviour and verification](#account-deletion-behaviour-and-verification)
- [Deploy Firestore security rules](#deploy-firestore-security-rules)
- [Troubleshooting and security notes](#troubleshooting-and-security-notes)

## Project documentation

- [Audit remediation record](docs/audit-remediation-2026-12.md)
- [Evidence mapping and source traceability](docs/evidence-mapping-2026-12.md)
- [Structured evidence data model](docs/structured-evidence-model-2026-12.md)
- [Scientific content scope and review status](docs/scientific-content-review-2026-12.md)
- [Deployment security policy](docs/deployment-security.md)
- [Privacy and diagnostics](docs/privacy-diagnostics.md)
- [Account deletion implementation and limitations](docs/account-deletion.md)
- [Deployment configuration examples](deployment-examples/README.md)

## Security automation and maintenance

GitHub Actions runs the CI workflow on pushes and pull requests. It type-checks and lints the project, runs unit and Firestore rules tests, and builds the production bundle. GitHub's repository-level CodeQL default setup performs JavaScript/TypeScript security analysis. Keep the default setup enabled; do not add a competing advanced CodeQL workflow unless the repository is deliberately migrated to advanced setup. Dependabot checks Bun dependencies and GitHub Actions monthly; minor and patch updates are grouped to reduce routine update noise.

The project is in maintenance/finalised state after the December 2026 audit. Do not add features or perform routine refactoring. Dependency changes are limited to the scheduled monthly Dependabot process. Make additional changes only to address a major security vulnerability or a material defect that prevents the documented application from operating safely.

## Requirements

- [Bun](https://bun.sh/) (recommended; the repository includes `bun.lock`). Node.js with a compatible package manager may also work, but the commands below use Bun.
- A Firebase account and Firebase project.
- A web host or static-site platform that serves static files over HTTPS. Deployment may use FTP/FTPS, Git integration, a provider CLI, or another platform-supported upload workflow.
- Optional: [Firebase CLI](https://firebase.google.com/docs/cli) for deploying Firestore rules from the command line.

## Get the source code

Clone the repository and enter the project directory:

```bash
git clone https://github.com/BlackKiteLabsHQ/PepLabAtlas.git
cd PepLabAtlas
```

If you already have a local checkout, update it with `git pull` from the branch you intend to build.

## Install and run locally

Install the exact dependency versions recorded in the lockfile:

```bash
bun install --frozen-lockfile
```

Create the local Firebase environment file:

```bash
cp .env.example .env.local
```

Fill in the Firebase values described in [Connect this application to Firebase](#connect-this-application-to-firebase). The app can compile without a configured Firebase project, but sign-in and cloud data features will not work until the values are supplied.

Start the Vite development server:

```bash
bun run dev
```

Open the local address printed by Vite (the default is `http://127.0.0.1:3000`). Stop the server with `Ctrl+C`.

Useful project commands:

```bash
bun run lint       # TypeScript type-check and ESLint
bun run test:unit  # Calculation, scheduler, interaction, diagnostics and pagination tests
bun run test:rules # Firestore security-rules tests using the Firestore emulator
bun run test:all   # Run unit and Firestore rules tests
bun run build      # Production build into dist/
bun run preview    # Preview the production build locally
```

`bun run test:rules` requires the Java runtime configured by the repository's test script and downloads/runs Firebase CLI tooling through Bun on first use.

## Create and configure Firebase

The application uses Firebase Authentication with Google sign-in and Cloud Firestore for user profiles, checklists, and clinician briefs. Guest nutrition tracker drafts are stored in browser localStorage on the current device until browser site data is cleared. Set up a separate Firebase project for each environment if you need isolation between development, staging, and production.

### 1. Create a Firebase project

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Select **Add project** and follow the wizard.
3. Give the project a unique project ID. Record that ID; it is used in `.env.local` and the Firebase CLI commands below.
4. Google Analytics is optional for this application.

### 2. Register a Firebase Web app

1. Open the new project overview.
2. Select **Add app** and choose the Web (`</>`) platform.
3. Give the app a recognizable nickname, such as `PeptideLab Atlas Web`.
4. Register the app. Firebase displays its web configuration object; keep the project settings page available for the next section.

The Firebase web configuration is public client-side configuration. It is expected to be included in the browser bundle. Do not create or download a service-account key for this frontend application.

### 3. Enable Google Authentication

1. In Firebase Console, open **Build → Authentication**.
2. Select **Get started** if prompted.
3. Open **Sign-in method** (or **Sign-in providers**, depending on the console layout).
4. Select **Google**, enable it, choose the support email required by Firebase, and save.
5. Open Authentication **Settings → Authorized domains**.
6. Ensure the development host and every hostname used by the deployed application are listed. Add the production domain and any required `www` or hosting subdomain explicitly.

Google sign-in requires HTTPS in production. `localhost` is normally authorized for local development; add any other development hostname you use.

### 4. Create the Cloud Firestore database

1. In Firebase Console, open **Build → Firestore Database**.
2. Select **Create database**.
3. Choose **Production mode**. Do not use open test rules for a deployed application.
4. Select the database location. Choose a region appropriate for your users and infrastructure; the location cannot be changed after the database is created.
5. Create the database.
6. The application defaults to the `(default)` database. If you create a named Firestore database instead, set `VITE_FIREBASE_DATABASE_ID` to that exact database ID.

Deploy the repository's `firestore.rules` before allowing users to work with cloud data. See [Deploy Firestore security rules](#deploy-firestore-security-rules). The `firestore-schema.json` file documents the intended data model; it does not configure or secure the database by itself.

## Connect this application to Firebase

### 1. Copy the Web app configuration

In Firebase Console, open **Project settings** (gear icon) → **General** → **Your apps** → select the registered Web app. Find the Firebase SDK setup/configuration section and choose the configuration view.

Copy the values into the matching entries in the project's `.env.local` file:

```dotenv
VITE_FIREBASE_API_KEY=your_web_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_APP_ID=your_web_app_id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id

# Optional. Use (default) unless you intentionally created a named database.
VITE_FIREBASE_DATABASE_ID=(default)
```

Use the exact values shown for your Firebase Web app. The storage bucket value is included in the standard Firebase app configuration; this application currently uses Authentication and Firestore as its cloud services.

### 2. Keep configuration out of source control

- `.env.local` is ignored by Git. Do not remove it from `.gitignore` or commit it.
- Vite embeds `VITE_*` values into the browser build. They are visible to users and are not secrets.
- Never put Firebase Admin SDK credentials, service-account JSON, private keys, or other privileged server credentials in `.env.local` or any `VITE_*` variable.
- Protect user data with Firebase Authentication and the deployed Firestore Security Rules, not by hiding the web API key.

### 3. Rebuild after changing Firebase settings

Vite reads environment variables when it builds the application. If you change `.env.local`, run a new production build and deploy the newly generated `dist/` contents. Changing Firebase Console settings alone does not require a rebuild unless the Web app configuration values changed.

## Public demonstration deployment

The public demonstration is hosted at [https://peplabatlas.unaux.com/](https://peplabatlas.unaux.com/). It exists only to demonstrate PepLab Atlas's features and user interface; it is not a production hosting environment or a security assurance.

**Hosting security is not guaranteed.** The current free subdomain does not provide controls for configuring custom HTTP security headers. Do not enter real personal, medical, account, or other sensitive information into the public demo. The presence of application-level safeguards does not guarantee the security of the hosting provider or its infrastructure.

Use a separately assessed hosting environment and Firebase project, with verified hosting controls and production acceptance testing, before any real-world deployment.

## Build for production

From the repository root, with `.env.local` configured for the target Firebase project:

```bash
bun run lint
bun run test:rules
bun run build
```

The deployable static website is generated in `dist/`. It contains `index.html`, bundled JavaScript and CSS, icons, PWA files, and other static assets. Do not upload the source tree, `node_modules`, `.env.local`, or the `dist` directory itself as a nested folder.

Optionally preview the production build before packaging:

```bash
bun run preview
```

Open the local preview URL printed by Vite and check the main application, Google sign-in, and Firestore connection against the intended Firebase project.

## Deploy to shared web hosting over FTP

This project is a static Vite application. The following workflow creates a ZIP containing the *contents* of `dist/`, ready to extract into a typical shared-hosting `htdocs` directory.

### 1. Create the production ZIP

Run from the repository root after a successful production build:

```bash
rm -f peplab-atlas-deploy.zip
(cd dist && zip -qr ../peplab-atlas-deploy.zip .)
```

Check the archive:

```bash
unzip -t peplab-atlas-deploy.zip
unzip -l peplab-atlas-deploy.zip | head -n 30
```

The archive root should contain `index.html`, `assets/`, and the PWA/static files. It should **not** contain a top-level `dist/` directory.

### 2. Upload and extract into `htdocs`

1. Sign in to your hosting control panel and open its File Manager, or connect using your FTP/FTPS client with the credentials supplied by your hosting provider.
2. Open the website's document root, normally named `htdocs` on the hosting setup used for this project. Confirm that this is the correct document root for the target domain.
3. Back up the current website files before replacing them. Keep the backup outside the live document root where it cannot be served publicly.
4. Upload `peplab-atlas-deploy.zip` into `htdocs` using FTP/FTPS or the hosting File Manager.
5. Use the hosting File Manager's **Extract** function to extract the ZIP directly inside `htdocs`.
6. Confirm that `htdocs/index.html` exists and that `htdocs/assets/` contains the generated bundles. If extraction creates `htdocs/dist/index.html`, move the *contents* of that `dist` folder up into `htdocs`.
7. Remove the uploaded ZIP from the public `htdocs` directory after extraction. Do not leave deployment archives or backups publicly accessible.
8. Confirm the domain has a valid TLS/SSL certificate and redirects to HTTPS.

Do not upload `.env.local`, Firebase service-account files, source maps you do not intend to publish, `node_modules`, or the repository itself. The Firebase client configuration is already embedded in the build output.

### 3. Verify the live deployment

1. Open the production domain in a private/incognito browser window.
2. Hard-refresh the page or clear the site's cached data if an older PWA/service-worker version appears.
3. Confirm the app loads without missing JavaScript or CSS assets.
4. Test Google sign-in and confirm the production hostname is listed in Firebase Authentication's authorized domains.
5. Confirm Firestore reads and writes work under the deployed security rules.
6. Test account deletion only with a dedicated test account. Follow the acceptance procedure in [Account deletion behaviour and verification](#account-deletion-behaviour-and-verification).

For updates, repeat the build, ZIP, upload, and extraction steps. Upload the new files while preserving the correct directory structure. If the browser continues to show an old PWA build, close installed app windows and clear the site's cached data/service worker before retesting.

Configure and verify HTTP security headers at the hosting layer. The application remains hosting-agnostic; see [Platform-independent deployment security](docs/deployment-security.md) for the baseline policy, Apache-compatible and Cloudflare Pages examples, HSTS conditions, and live verification commands. For a selected host, copy only its example into the root of the deployment output before packaging or publishing. Do not assume that a provider supports every directive.

## Account deletion behaviour and verification

The **Delete All Account Data** action is intended to remove the signed-in user's cloud records and Firebase Authentication account. The current client-side implementation supports accounts linked to Google sign-in.

### Deletion sequence

1. Confirm that the active Firebase Authentication user matches the requested UID.
2. Reauthenticate the user with Google. If reauthentication is cancelled or fails, the deletion process stops before any Firestore records are removed.
3. Delete the user's `checklists` and `briefs` subcollections in batches, then delete the parent `users/{uid}` profile document.
4. Delete the Firebase Authentication user.

If the Firestore deletion succeeds but Firebase Authentication deletion fails, the application reports the partial failure and instructs the user to sign in again and retry. The operation is not atomic across Firestore and Firebase Authentication. Automated orchestration tests verify step ordering, stop-on-Firestore-failure behaviour, and safe partial-failure messaging. A fully coordinated workflow requires a trusted backend and durable deletion-job state.

Accounts that are not linked to Google are not deleted by this client-side flow; the application reports that support must be contacted. Do not tell a user that the account is fully deleted based only on the disappearance of their Firestore profile.

### Production acceptance test

Use a dedicated test account with no real user data:

1. Sign in with Google and accept the current consent prompt.
2. Create at least one checklist entry and one saved clinician brief so that both child collections contain test records.
3. Select **Delete All Account Data** and confirm the action.
4. Complete the Google reauthentication prompt.
5. In Firebase Console, verify that the user is absent from **Authentication → Users**.
6. In Firestore, verify that `users/{uid}` and its `checklists` and `briefs` subcollections are absent.
7. Record the test date, deployed build/revision, and the observed result. Do not use the app's success toast as the only verification evidence.

**Latest production verification — 2026-12-16:** The project owner confirmed that, after uploading the latest build, the test account was deleted from both Firebase Authentication and Firestore. This confirms the end-to-end account-deletion path for the tested Google-linked account. It does not establish support for other authentication providers.

## Deploy Firestore security rules

The repository includes `firebase.json` and `firestore.rules`. You can deploy the rules using the Firebase CLI without deploying Firebase Hosting (the website is deployed separately to your FTP host).

1. Install or invoke the Firebase CLI. With Bun, you can run it through `bunx` without a global installation.
2. Authenticate and select the Firebase project:

   ```bash
   bunx firebase-tools login
   bunx firebase-tools projects:list
   ```

3. Deploy only Firestore rules to the intended project:

   ```bash
   bunx firebase-tools deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID
   ```

4. In Firebase Console → Firestore Database → **Rules**, verify that the published rules match the repository's `firestore.rules`.

Do not deploy rules copied from an old project or replace these rules with permissive test rules. Review and test any rules changes before deploying them to production. The project's `bun run test:rules` command runs the automated Firestore rules tests against the emulator.

## Troubleshooting and security notes

- **Firebase setup screen appears:** Check that `.env.local` exists, the required `VITE_FIREBASE_*` values are populated, and you rebuilt after changing them. The required values are API key, Auth domain, project ID, and app ID.
- **Google sign-in reports an unauthorized domain:** Add the exact hostname (including the correct `www` or hosting subdomain) under Authentication → Settings → Authorized domains.
- **Firestore permission denied:** Confirm that the app points to the intended Firebase project/database and that the repository's current `firestore.rules` have been deployed. Do not solve this by making the database public.
- **Firebase connects but user data does not appear:** Check the browser console for the Firebase error code and verify that the signed-in account has accepted the app's current consent requirements.
- **The page loads without styling or scripts:** Confirm `index.html` and the `assets/` directory are directly inside `htdocs`, and that the host has not changed the asset paths.
- **An older version remains visible:** Clear the browser cache/site data and unregister or refresh the service worker for the domain, then reload.
- **Database location:** Firestore's database location is fixed at creation. Choose carefully before creating the production database.
- **Public client configuration:** Firebase Web API keys and `VITE_*` settings are public. Never embed service-account credentials or Admin SDK keys in the frontend.
- **Access control:** Keep Google Authentication enabled, restrict authorized domains, deploy restrictive Firestore rules, and consider enabling Firebase App Check after validating the application's integration.
- **Guest data:** Guest tracker drafts use browser localStorage and are not encrypted by this application. Avoid entering highly sensitive details on shared devices; use the Nutrition Tracker’s Clear guest data control to remove its guest snapshot.
- **Cloud data encryption:** Firebase provides platform-managed protections, but this application does not implement application-layer encryption for saved profiles, checklists, or briefs. Do not describe the cloud archive as end-to-end or app-encrypted.
- **Bounded reads:** The saved-brief workspace listens to the latest 50 records. The account JSON export paginates through the complete checklist and brief history.

## Project files

| File or directory | Purpose |
| --- | --- |
| `src/` | Application source code |
| `public/` | Static icons and public assets copied into the build |
| `docs/images/` | Documentation images |
| `docs/account-deletion.md` | Account-deletion implementation, limitations, and production acceptance record |
| `.env.example` | Template for local Firebase configuration |
| `.env.local` | Local Firebase configuration; ignored by Git |
| `firestore.rules` | Firestore security rules deployed to Firebase |
| `firestore-schema.json` | Reference documentation for the Firestore data model |
| `firebase.json` | Firebase CLI configuration for rules and emulator |
| `docs/deployment-security.md` | Hosting-agnostic security-header policy and verification guidance |
| `deployment-examples/` | Optional Apache-compatible and Cloudflare Pages configuration examples; not included in the application build |
| `dist/` | Generated production website; recreated by `bun run build` |


## License

PepLab Atlas is distributed under a custom source-available licence. Personal use,
public forks and modifications, and qualifying commercial research/testing are
permitted with attribution. Production and sales remain prohibited without a
separate written commercial agreement. Unauthorised sales trigger a cease-and-
desist requirement and a claim for 10% of the gross sale price of each
infringing unit, without granting permission to sell. See [LICENSE](LICENSE)
for the complete terms. This is not an OSI-approved open-source licence.
