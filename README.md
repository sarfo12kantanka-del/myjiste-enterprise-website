# MYJISTE ENTERPRISE Website

## Run locally

```sh
npm ci
npm run dev
```

## Build and deploy

```sh
npm run build
```

The production site is written to `dist/`. Netlify uses the build command and
publish directory configured in `netlify.toml`.

The GitHub Actions workflow also deploys `main` to GitHub Pages at
`https://sarfo12kantanka-del.github.io/myjiste-enterprise-website/`.

To open the production site directly from the project folder, run the build
first and then open `index.html`. It opens the standalone build from `dist/`.
