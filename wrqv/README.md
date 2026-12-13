
# Wadi Rum Quiet Village

The site is a React single-page app built with Vite.

## Publish with GitHub Pages

The repository includes a GitHub Actions workflow that installs dependencies,
builds the site, and deploys it to GitHub Pages whenever changes are pushed to
`main`. It also supports manual runs from the **Actions** tab.

1. In the repository, open **Settings → Pages**.
2. Set the build and deployment source to **GitHub Actions**.
3. Push to `main`, or run **Deploy to GitHub Pages** from the **Actions** tab.
4. Once the workflow succeeds, open the Pages URL shown in the deployment.

The workflow builds for this repository's project URL (`/quietvillage/`) and
adds a fallback page so direct visits and refreshes on tour pages work. For a
different repository name or a custom domain, update `VITE_BASE_PATH` in
`.github/workflows/deploy-pages.yml` to the required base path (use `/` for a
custom domain served from the domain root).

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`, then preview it with
`npm run preview`.
