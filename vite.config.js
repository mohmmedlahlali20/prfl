import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import githubStats from './api/github-stats.js'

function githubStatsDevMiddleware(env) {
  return {
    name: 'github-stats-dev-api',
    configureServer(server) {
      Object.assign(process.env, { GITHUB_USERNAME: env.GITHUB_USERNAME || process.env.GITHUB_USERNAME, GITHUB_TOKEN: env.GITHUB_TOKEN || process.env.GITHUB_TOKEN, GITHUB_CACHE_TTL: env.GITHUB_CACHE_TTL || process.env.GITHUB_CACHE_TTL })
      server.middlewares.use('/api/github-stats', async (_request, response) => {
        const result = { statusCode: 200, body: '' }
        const adapter = { status(code) { result.statusCode = code; return adapter }, json(body) { result.body = JSON.stringify(body); response.statusCode = result.statusCode; response.setHeader('Content-Type', 'application/json'); response.end(result.body) } }
        try { await githubStats({}, adapter) } catch { response.statusCode = 502; response.end(JSON.stringify({ error: 'GitHub statistics are temporarily unavailable.' })) }
      })
    },
  }
}

export default defineConfig(({ mode }) => { const env = loadEnv(mode, process.cwd(), ''); return { plugins: [react(), githubStatsDevMiddleware(env)] } })
