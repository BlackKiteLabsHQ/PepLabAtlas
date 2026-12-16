# Deployment configuration examples

These files are optional deployment-layer examples. They are deliberately kept
outside `public/` and the Vite build so that one hosting provider's syntax is
never shipped as application content or imposed on another provider.

- `apache/.htaccess`: Apache-compatible hosts, and LiteSpeed hosts where
  `.htaccess` overrides and `mod_headers`/rewrite compatibility are enabled.
  This is the closest starting point for conventional FTP/shared hosting.
- `cloudflare-pages/_headers`: Cloudflare Pages static deployment.

Hostinger plans and ProFreeHost environments can differ in server software,
permissions, and header support. Confirm the actual web server and permitted
directives in the hosting control panel or with the provider. Do not assume
that uploading `.htaccess` guarantees the headers are being applied.

For another provider, translate the policy in
[`docs/deployment-security.md`](../docs/deployment-security.md) into that
provider's response-header configuration. Do not copy provider syntax blindly.
