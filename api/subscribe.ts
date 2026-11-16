import type { VercelRequest, VercelResponse } from '@vercel/node'

// Plain email-list signup (the /art page). Saves the address as a subscribed Resend contact and nothing else:
// no notification email, so a busy week of sign-ups doesn't flood Kelly's inbox. They show up in Resend > Contacts.
// Self-contained on purpose: Vercel's build can't resolve imports between files in api/.
const RESEND_CONTACTS_URL = 'https://api.resend.com/contacts'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const body = (req.body ?? {}) as { email?: unknown; company?: unknown }

  if (body.company) {
    // Honeypot: silently accept so a bot doesn't learn its submission was rejected.
    res.status(200).json({ ok: true })
    return
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : ''
  if (!email || !EMAIL_PATTERN.test(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' })
    return
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set in this Vercel project')
    res.status(500).json({ error: 'Something went wrong. Please try again later.' })
    return
  }

  const segmentId = process.env.RESEND_SEGMENT_ID
  try {
    const resendRes = await fetch(RESEND_CONTACTS_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        email,
        unsubscribed: false,
        ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
      }),
    })
    if (!resendRes.ok) {
      const text = await resendRes.text()
      // Someone already on the list signing up again is not an error from their point of view.
      if (resendRes.status === 409 || /already exists/i.test(text)) {
        res.status(200).json({ ok: true })
        return
      }
      console.error(`Resend contacts API error (${resendRes.status}): ${text}`)
      res.status(502).json({ error: 'Something went wrong. Please try again later.' })
      return
    }
  } catch (err) {
    console.error('Resend contacts API request failed', err)
    res.status(502).json({ error: 'Something went wrong. Please try again later.' })
    return
  }

  res.status(200).json({ ok: true })
}
