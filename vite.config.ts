import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { PluginOption, Connect } from 'vite'

function vercelFunctionsDev(): PluginOption {
  return {
    name: 'vercel-functions-dev',
    configureServer(server) {
      const handler: Connect.NextHandleFunction = (req, res, next) => {
        if (req.url !== '/api/send-email') {
          next()
          return
        }

        const sendJson = (statusCode: number, payload: unknown) => {
          res.statusCode = statusCode
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(payload))
        }

        if (!req.method || req.method !== 'POST') {
          sendJson(405, { success: false, message: 'Method not allowed' })
          return
        }

        import('./api/send-email.js')
          .then(async ({ sendEmail, ApiError }) => {
            try {
              const chunks: Buffer[] = []
              for await (const chunk of req) chunks.push(chunk as Buffer)
              const raw = Buffer.concat(chunks).toString('utf8') || '{}'
              let body: unknown
              try {
                body = JSON.parse(raw)
              } catch {
                sendJson(400, { success: false, message: 'Invalid request body' })
                return
              }
              const result = await sendEmail(body)
              sendJson(200, result)
            } catch (error) {
              if (error instanceof ApiError) {
                sendJson(error.statusCode, { success: false, message: error.message })
              } else {
                console.error('Unexpected error:', error instanceof Error ? error.message : error)
                sendJson(500, { success: false, message: 'Unable to send email' })
              }
            }
          })
          .catch(() => {
            sendJson(500, { success: false, message: 'Unable to send email' })
          })
      }

      server.middlewares.use(handler)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['ZOHO_CLIENT_ID', 'ZOHO_CLIENT_SECRET', 'ZOHO_REFRESH_TOKEN', 'ZOHO_ACCOUNT_ID', 'ZOHO_FROM_EMAIL']) {
    if (env[key]) process.env[key] = env[key]
  }

  return {
    plugins: [react(), tailwindcss(), vercelFunctionsDev()],
  }
})