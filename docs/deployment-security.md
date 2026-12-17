# Platform-independent deployment security

## Public demonstration environment

The current public demonstration is hosted at
[https://peplabatlas.unaux.com/](https://peplabatlas.unaux.com/). It is provided
only to demonstrate PepLab Atlas features and appearance. It is not a
production hosting environment, and **hosting security is not guaranteed**.
The free subdomain does not expose controls for configuring custom HTTP
security headers. Do not enter real personal, medical, account, or other
sensitive information into this demonstration.

Application-level security controls do not guarantee the security of the
hosting provider, its infrastructure, or its configuration. A production
deployment must use a separately assessed host and verify the effective
security controls against the live public responses.

## Purpose and design rule

Peptidelab Atlas is a static Vite/React application. The production build is the
contents of `dist/`; it does not require a particular web host, CDN, control
panel, or deployment API.

Keep the application portable:

- Do not add hosting-provider SDKs or deployment dependencies to the runtime.
- Keep server/CDN response-header configuration outside `public/` and the Vite
  build.
- Treat the policy below as the application's hosting contract. Translate it
  into the syntax supported by the chosen web server, CDN, or static host.
- Verify the actual response headers after every first deployment and after
  material hosting changes. A configuration file alone is not proof that a
  host applied it.

## Responsibility split

| Control | Where it is enforced | Notes |
| --- | --- | --- |
| Authentication and authorization | Firebase Authentication and Firestore Security Rules | Browser code is not an authorization boundary. |
| Safe rendering and error handling | Application | Continue avoiding unsafe HTML injection and raw backend errors. |
| Content Security Policy (CSP) | HTTP response header at host/CDN | The policy must be adjusted if new external services are introduced. |
| HSTS | HTTPS-serving host/CDN | Enable only after HTTPS works correctly for the hostname. |
| Frame, MIME, referrer and permissions policies | HTTP response headers | Provider syntax differs; validate the resulting response. |
| TLS certificate and HTTP-to-HTTPS redirect | Host/CDN | The app cannot provision or enforce the host's certificate. |
| Firestore rules | Firebase | Deploy and test separately from the static website. |

## Baseline response-header policy

The supplied Apache and Cloudflare Pages examples implement this baseline:

| Header | Baseline | Purpose |
| --- | --- | --- |
| `Content-Security-Policy` | See complete value in examples | Restricts script, style, font, image, connection, frame and worker sources. |
| `Strict-Transport-Security` | `max-age=31536000` | Tells browsers to use HTTPS for future visits after a successful HTTPS visit. |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer detail sent to other origins. |
| `X-Frame-Options` | `DENY` | Legacy clickjacking protection; CSP `frame-ancestors` is the modern control. |
| `Permissions-Policy` | Disable camera, microphone, geolocation and payment | These capabilities are not required by the current application. |
| `Cross-Origin-Opener-Policy` | `same-origin-allow-popups` | Preserves compatibility with the Google sign-in popup flow while isolating the opener context. |

### CSP integration notes

The baseline CSP reflects the current application integrations:

- Same-origin application scripts and workers.
- Google Fonts stylesheet and font delivery.
- Firebase/Google API connections used by Firebase Authentication and Firestore.
- Google Authentication popup/iframe endpoints.
- Google-hosted profile images.

The theme bootstrap is loaded from `/theme-init.js` rather than inline HTML so
that `script-src 'self'` can be used without `'unsafe-inline'` or
`'unsafe-eval'` for scripts. Inline styles remain permitted because the UI
uses runtime styling; this is narrower than permitting inline scripts.

CSP is an enforcement policy, not a set-and-forget string. Test sign-in,
Firestore operations, PWA installation/update, fonts, profile images, and all
major application screens after enabling it. Browser developer tools report
blocked resources. If a future feature adds a new external origin, add only the
specific required origin after verifying why it is needed. Do not solve CSP
errors by adding `*`, `https:`, or `'unsafe-eval'` globally.

The current policy deliberately does not enable COEP or CORP. Those cross-origin
isolation controls can break third-party resources and are not required for the
current feature set.

## HSTS deployment conditions

HSTS is only meaningful when the site is served over valid HTTPS. Before
enabling it:

1. Confirm the production hostname has a valid TLS certificate.
2. Confirm HTTP redirects to HTTPS without loops or mixed-content failures.
3. Confirm every required hostname/subdomain is HTTPS-capable before adding
   `includeSubDomains`.
4. Do not add the `preload` directive or submit a domain to browser preload
   lists unless the domain owner understands the long-lived consequences.

The examples use `max-age=31536000` without `includeSubDomains` or
`preload`. A host may provide HSTS automatically; avoid conflicting duplicate
header values.

## Deployment examples

Examples are in [deployment-examples](../deployment-examples/):

- [Apache-compatible shared hosting](../deployment-examples/apache/.htaccess)
- [Cloudflare Pages](../deployment-examples/cloudflare-pages/_headers)

For Hostinger, use the Apache-compatible example only if the selected plan
supports the relevant `.htaccess` directives; verify the actual plan and server.
For ProFreeHost or any other FTP host, first confirm whether custom response
headers and rewrite rules are permitted. If the host does not permit them, ask
the provider about available controls or use a compatible CDN/proxy in front of
the origin. Do not claim the baseline is active when the host cannot apply it.

### Put the selected example in the deployment output

The examples are intentionally not stored in `public/`, so Vite does not copy
them into every build. After `bun run build`, copy only the matching file into
the root of `dist/` before packaging or publishing:

- Apache/LiteSpeed-compatible host: copy
  `deployment-examples/apache/.htaccess` to `dist/.htaccess`.
- Cloudflare Pages: copy
  `deployment-examples/cloudflare-pages/_headers` to `dist/_headers`.

Do not copy both by default. Keep the example in source control under
`deployment-examples/`; treat the copy into `dist/` as a deployment step.

Other providers should receive the same header names and policy values through
their own configuration interface. Do not commit multiple conflicting header
policies into the application bundle.

## Verification

Run these checks against the actual production origin after deployment. Replace
the example hostname with the exact canonical hostname:

```bash
# Inspect the final response headers (follow redirects).
curl -sS -D - -o /dev/null -L https://example.com/

# Check the redirect from HTTP to HTTPS.
curl -sS -I http://example.com/

# Print selected security headers.
curl -sS -D - -o /dev/null -L https://example.com/ |
  tr -d '\r' |
  grep -iE '^(content-security-policy|strict-transport-security|x-content-type-options|referrer-policy|x-frame-options|permissions-policy|cross-origin-opener-policy):'
```

Also verify in a browser:

1. No CSP violations appear during normal use.
2. Google sign-in opens, completes, and returns to the application.
3. Firestore reads/writes work under production rules.
4. Fonts and Google profile images load.
5. PWA install, offline shell, and service-worker updates work.
6. Unknown client-side routes resolve to the SPA entry point if the host requires
   an explicit rewrite rule.

A missing header in the final response means the host has not applied it,
regardless of whether a configuration file was uploaded. Some hosts add headers
at a CDN edge; inspect the public response, not only the origin server.

## Change control

When adding an external integration, document its required origins and update
the CSP examples. Validate the change in a staging deployment before
production. Keep this document provider-neutral; provider-specific syntax
belongs only in the example directories.
