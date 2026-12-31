# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# GitHub statistics

The portfolio reads `/api/github-stats` from a server-side function. Configure these deployment environment variables without committing them:

```env
GITHUB_USERNAME=mohmmedlahlali20
GITHUB_TOKEN=<read-only token stored in the host secret manager>
GITHUB_CACHE_TTL=3600
```

The token is never sent to the browser. The endpoint uses GitHub REST and GraphQL APIs, paginates repositories, caches responses, returns stale cached data during temporary API failures, and sanitizes private repository data to aggregate counts only. A token needs repository read access for private repositories whose activity should be included; inaccessible organization repositories will not be represented.
