export async function sendEmail({ to, subject, content }: { to: string; subject: string; content: string }) {
  const response = await fetch('/api/send-email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to,
      subject,
      content,
    }),
  })

  const data = (await response.json()) as { success?: boolean; message?: string }

  if (!response.ok) {
    throw new Error(data.message || 'Failed to send email')
  }

  return data
}