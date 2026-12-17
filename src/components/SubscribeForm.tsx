import { useState, type CSSProperties, type FormEvent } from 'react'
import { DISPLAY } from './shared'

// Email-list signup for the newsletter pages. Posts to /api/subscribe, which saves a subscribed Resend contact.
type Status = 'idle' | 'sending' | 'done' | 'error'

const input: CSSProperties = {
  flex: '1 1 260px',
  minWidth: 0,
  boxSizing: 'border-box',
  font: 'inherit',
  fontSize: 18,
  padding: '16px 18px',
  border: '3px solid #000',
  borderRadius: 16,
  background: '#fff',
  color: '#131114',
}

export function SubscribeForm({ source = 'newsletter' }: { source?: string }) {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('') // honeypot: real people never see or fill this
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, company, source }),
      })
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <p role="status" style={{ ...DISPLAY, margin: 0, fontWeight: 700, fontSize: 24, lineHeight: 1.3, color: '#FFF6AD' }}>
        You&rsquo;re on the list! Watch your inbox for the next note.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', maxWidth: 560 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <label htmlFor="newsletter-email" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />
        <div aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }}>
          <input type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="nw-pop"
          style={{
            ...DISPLAY,
            fontWeight: 700,
            fontSize: 18,
            lineHeight: 1,
            padding: '20px 28px 15px',
            borderRadius: 16,
            border: '3px solid #fff',
            background: '#FFA9F8',
            color: '#000',
            cursor: status === 'sending' ? 'wait' : 'pointer',
          }}
        >
          {status === 'sending' ? 'Sending…' : 'Subscribe'}
        </button>
      </div>
      {status === 'error' && (
        <p role="alert" style={{ margin: 0, fontSize: 16, color: '#FFD0D3' }}>
          {error}
        </p>
      )}
      <p style={{ margin: 0, fontSize: 15, color: 'rgba(255,255,255,.8)' }}>Occasional emails only. Unsubscribe anytime.</p>
    </form>
  )
}
