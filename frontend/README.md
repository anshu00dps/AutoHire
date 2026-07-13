# JobFlow AI — Frontend

React + TypeScript + Vite frontend for JobFlow AI, deployed to GitHub Pages at
[anshu00dps.github.io/AutoHire](https://anshu00dps.github.io/AutoHire/).

See the [project blueprint](../JobFlow_AI_Project_Blueprint.md) for the full
product and architecture context. This app currently runs against typed mock
data (see `src/data/` and `src/hooks/`) since the FastAPI + LangGraph backend
described in the blueprint doesn't exist yet — those hooks are the seam where
real API calls will replace the mock data.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build locally
```

## Deployment

Pushes to `main` that touch `frontend/**` trigger
[`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml),
which builds this app and publishes `dist/` to GitHub Pages. `vite.config.ts`
sets `base: '/AutoHire/'` to match the project Pages URL.
