# forktrix-frontend-test

A frontend-only test site (no backend) for **Forktrix Cloud → Deployments → Static Site**.

It is a tiny Vite single-page app with three routes (`/`, `/about`, `/checks`), a build-time stamp, and in-browser checks.

## Deploy it with Forktrix Cloud

**Deployments → New → Static Site**:

| Field | Value |
|---|---|
| Git repository | `https://github.com/CODERNSINGH/forktrix-frontend-test` |
| Branch | `main` |
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |
| Single-page app | **on** (so `/about` works when opened directly) |
| Auto-deploy | on |

Then open the app's address and visit `/checks`: every line should be green.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```
