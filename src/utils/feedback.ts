import { FEEDBACK_ENDPOINT } from '../config/site'

export async function sendSuggestion(idea: string, email: string, trap: string): Promise<void> {
  if (!FEEDBACK_ENDPOINT) throw new Error('No feedback endpoint is configured.')

  const body = new FormData()
  body.set('_subject', 'New card suggestion')
  body.set('message', idea)
  if (email) body.set('email', email)
  // Formspree drops submissions where this hidden field is filled in.
  body.set('_gotcha', trap)

  const response = await fetch(FEEDBACK_ENDPOINT, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) throw new Error(`Suggestion was not accepted (${response.status}).`)
}
