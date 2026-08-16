const ZOHO_TOKEN_URL = 'https://accounts.zoho.com/oauth/v2/token'
const ZOHO_MAIL_URL = 'https://mail.zoho.com/api/accounts'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export class ApiError extends Error {
  constructor(statusCode, message) {
    super(message)
    this.statusCode = statusCode
  }
}

function readConfig() {
  return {
    clientId: process.env.ZOHO_CLIENT_ID,
    clientSecret: process.env.ZOHO_CLIENT_SECRET,
    refreshToken: process.env.ZOHO_REFRESH_TOKEN,
    accountId: process.env.ZOHO_ACCOUNT_ID,
    fromEmail: process.env.ZOHO_FROM_EMAIL,
  }
}

function isConfigured({ clientId, clientSecret, refreshToken, accountId, fromEmail }) {
  return Boolean(clientId && clientSecret && refreshToken && accountId && fromEmail)
}

async function getAccessToken({ clientId, clientSecret, refreshToken }) {
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
  })

  const response = await fetch(ZOHO_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })

  if (!response.ok) {
    throw new Error(`Zoho token request failed with status ${response.status}`)
  }

  const data = await response.json()

  if (!data.access_token) {
    throw new Error('Zoho token request returned no access token')
  }

  return data.access_token
}

async function dispatchMessage({ accountId, fromEmail, to, subject, content, accessToken }) {
  const response = await fetch(`${ZOHO_MAIL_URL}/${accountId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Zoho-oauthtoken ${accessToken}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      fromAddress: fromEmail,
      toAddress: to,
      subject,
      content,
      mailFormat: 'html',
    }),
  })

  if (!response.ok) {
    throw new Error(`Zoho mail request failed with status ${response.status}`)
  }
}

export async function sendEmail({ to, subject, content } = {}) {
  if (!to || !EMAIL_REGEX.test(to)) {
    throw new ApiError(400, 'A valid recipient email is required')
  }
  if (!subject || typeof subject !== 'string') {
    throw new ApiError(400, 'Subject is required')
  }
  if (!content || typeof content !== 'string') {
    throw new ApiError(400, 'Content is required')
  }

  const config = readConfig()
  if (!isConfigured(config)) {
    console.error('Zoho environment variables are not fully configured')
    throw new ApiError(500, 'Unable to send email')
  }

  let accessToken
  try {
    accessToken = await getAccessToken(config)
  } catch (error) {
    console.error('Zoho OAuth failure:', error.message)
    throw new ApiError(500, 'Unable to send email')
  }

  try {
    await dispatchMessage({ ...config, to, subject, content, accessToken })
  } catch (error) {
    console.error('Zoho mail failure:', error.message)
    throw new ApiError(500, 'Unable to send email')
  }

  return { success: true, message: 'Email sent successfully' }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' })
  }

  let body
  try {
    body = typeof req.body === 'object' && req.body !== null ? req.body : JSON.parse(req.body || '{}')
  } catch (_) {
    return res.status(400).json({ success: false, message: 'Invalid request body' })
  }

  try {
    const result = await sendEmail(body)
    return res.status(200).json(result)
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.statusCode).json({ success: false, message: error.message })
    }
    console.error('Unexpected error:', error.message)
    return res.status(500).json({ success: false, message: 'Unable to send email' })
  }
}