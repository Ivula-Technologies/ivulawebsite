# cPanel deployment

## Deploy from GitHub (recommended)

Every merge to `main` is built by GitHub Actions (the CI workflow) and committed
to the `cpanel-deploy` branch: the built site in `site/` and a `.cpanel.yml`
that copies it into `public_html`. cPanel pulls that branch, so there is no zip
to upload.

### One-time setup (about 5 minutes)

1. cPanel → **Git™ Version Control** → **Create**.
2. Turn **Clone a Repository** on and fill in:
   - Clone URL: `https://github.com/Ivula-Technologies/ivulawebsite.git`
     (public repo, so no key is needed)
   - Repository Path: `repositories/ivulawebsite` (outside `public_html`)
   - Repository Name: `ivulawebsite`
3. Click **Create** and wait for the clone to finish.
4. **Manage** → **Basic Information** → **Checked-Out Branch**: choose
   `cpanel-deploy` and click **Update**.
5. **Pull or Deploy** → **Deploy HEAD Commit**.

### Each update after a merge

cPanel → **Git™ Version Control** → **Manage** (ivulawebsite) → **Pull or
Deploy** → **Update from Remote**, then **Deploy HEAD Commit**. Check that the
**Last Deployment Information** shows the newest "Build of …" commit.

Wait for the green CI run on `main` (a few minutes after the merge) before
updating, or cPanel pulls the previous build.

### Notes

- The deploy copies files over the live site and never deletes anything, so
  other folders in `public_html` are safe. Old `_next/` files from earlier
  builds stay behind; they are unused and harmless.
- If a deploy shows an error about `DEPLOYPATH`, edit `deploy/cpanel.yml` to
  use the full path, e.g. `/home/<cpanel user>/public_html/`.
- To deploy a build by hand instead, the steps below still work: download the
  `ivulawebsite-cpanel` artifact from the CI run, or build locally.

## Manual upload

This site is configured as a static Next.js export for standard cPanel/Apache hosting.

### Build

Use Node.js 20 or newer.

```bash
npm ci
npm run build
```

A successful build creates an `out/` directory.

### Upload to cPanel

1. In cPanel, open **File Manager**.
2. Open the document root for `ivulatechnologies.com` (normally `public_html/`, unless the domain is configured with a different document root).
3. Back up or remove the old website files from that document root.
4. Upload the **contents of `out/`**, not the `out` folder itself.
5. Confirm that `index.html`, `.htaccess`, `_next/`, `products/`, `services/`, `hosting/`, `roadmap/`, `care-plans/`, `pricing/`, and `contact/` are directly inside the document root. In cPanel, enable **Show Hidden Files** if `.htaccess` is not visible.
6. In cPanel **SSL/TLS Status**, enable AutoSSL for the domain.
7. Test the temporary/server URL if available before changing DNS.

## DNS cutover

Only after the cPanel copy is working:

1. Point the domain's authoritative DNS back to the DNS provider you intend to use (for HostPinnacle-managed DNS, use the nameservers shown in your HostPinnacle account).
2. In the DNS zone, point the root domain and `www` to the cPanel hosting account as instructed by HostPinnacle.
3. Wait for DNS propagation.
4. Verify both:
   - https://ivulatechnologies.com
   - https://www.ivulatechnologies.com
5. Remove the old Vercel domain/project only after the cPanel site is confirmed live.

## Important

The current site is suitable for static export because its contact actions are `mailto:` links and the product detail pages are generated at build time. If server-side APIs, authentication, or server actions are added later, the deployment strategy will need to change.
