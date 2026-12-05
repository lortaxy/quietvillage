# Security notes

This is a static front-end site (React + Vite). It has no server, database, login, API keys or file uploads,
so its protection comes from the build, the HTTP headers the host sends, and careful handling of the few
places that touch untrusted input (the URL and the enquiry form).

## Deployment requirements (cannot be enforced from code)

1. **Serve over HTTPS only** and redirect HTTP to HTTPS at the host.
2. **Send the security headers.** `npm run build` output must be deployed with the headers in
   `security/headers.js`. Generated configs: `public/_headers` (Netlify, Cloudflare Pages), `vercel.json`
   (Vercel), `deploy/nginx.conf.example`. After changing `security/headers.js`, run `npm run security:generate`.
   Verify the live site at https://securityheaders.com.
3. **Serve `index.html` for unknown paths** (single-page app routing) but do not expose dotfiles or `.git`.
4. **Never put secrets in this project.** Anything prefixed `VITE_` is bundled into public JavaScript.
   `.env*` files are git-ignored.
5. **Dependencies:** run `npm audit --omit=dev` (`npm run audit:deps`) before each release and update
   `vite` and `@vitejs/plugin-react` to current versions. `vite dev` and `vite preview` are for local use only.

## What the code enforces

- Content Security Policy without `unsafe-inline` or `unsafe-eval`; scripts only from the site itself.
- Router and links accept only same-site paths; hash handling never builds CSS selectors from the URL.
- The booking form builds the `mailto:` link from length-limited, sanitised, URL-encoded values, and the
  tour must be one of the offered tours, so no extra email headers can be injected.
- Production builds drop `console`/`debugger` statements and ship no source maps.

## Reporting a vulnerability

See `public/.well-known/security.txt`.
