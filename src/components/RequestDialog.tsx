import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CREDIT_HANDLE, CREDIT_URL, FEEDBACK_ENDPOINT } from '../config/site'
import { sendSuggestion } from '../utils/feedback'

type Status = 'editing' | 'sending' | 'sent' | 'failed'

interface RequestDialogProps {
  open: boolean
  onClose: () => void
}

export function RequestDialog({ open, onClose }: RequestDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const ideaRef = useRef<HTMLTextAreaElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const trapRef = useRef<HTMLInputElement>(null)
  const doneRef = useRef<HTMLButtonElement>(null)
  const pressedBackdrop = useRef(false)
  const [idea, setIdea] = useState('')
  const [email, setEmail] = useState('')
  const [ideaError, setIdeaError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [status, setStatus] = useState<Status>('editing')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      ;(ideaRef.current ?? doneRef.current)?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus()
  }, [status])

  const finish = () => {
    onClose()
    // Let the closing animation finish before the form comes back.
    window.setTimeout(() => setStatus('editing'), 250)
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (status === 'sending' || !FEEDBACK_ENDPOINT) return
    const missingIdea = !idea.trim()
    const badEmail = Boolean(emailRef.current && !emailRef.current.validity.valid)
    setIdeaError(missingIdea ? 'Tell me which card you’d like to see.' : '')
    setEmailError(badEmail ? 'That email doesn’t look right. Fix it or leave it blank.' : '')
    if (missingIdea || badEmail) {
      ;(missingIdea ? ideaRef : emailRef).current?.focus()
      return
    }

    setStatus('sending')
    try {
      await sendSuggestion(idea.trim(), email.trim(), trapRef.current?.value ?? '')
      setIdea('')
      setEmail('')
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const instagram = (
    <a href={CREDIT_URL} target="_blank" rel="noopener noreferrer">{CREDIT_HANDLE}</a>
  )

  return (
    <dialog
      ref={dialogRef}
      className="request-dialog"
      aria-labelledby="request-title"
      aria-describedby="request-description"
      onClose={status === 'sent' ? finish : onClose}
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) onClose()
      }}
    >
      <div className="request-card">
        <span className="request-slot" aria-hidden="true" />
        {status === 'sent' ? (
          <div role="status">
            <h2 id="request-title">Got it, thank you!</h2>
            <p id="request-description" className="request-description">
              Your idea has been sent to me.
            </p>
            <div className="request-actions">
              <button ref={doneRef} className="bevel-button primary-button" type="button" onClick={finish}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={(event) => void submit(event)}>
            <h2 id="request-title">Have an idea?</h2>
            <p id="request-description" className="request-description">
              Have a template you’d love to see? Tell me about it.
            </p>

            <div className="request-field">
              <label htmlFor="request-idea">Your idea</label>
              <textarea
                ref={ideaRef}
                id="request-idea"
                rows={4}
                maxLength={1000}
                required
                value={idea}
                aria-invalid={Boolean(ideaError)}
                aria-describedby={ideaError ? 'request-idea-error' : undefined}
                onChange={(event) => {
                  setIdea(event.currentTarget.value)
                  setIdeaError('')
                }}
              />
              {ideaError && <p id="request-idea-error" className="request-error">{ideaError}</p>}
            </div>

            <div className="request-field">
              <label htmlFor="request-email">Email <span>(optional, if you’d like a reply)</span></label>
              <input
                ref={emailRef}
                id="request-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={email}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'request-email-error' : undefined}
                onChange={(event) => {
                  setEmail(event.currentTarget.value)
                  setEmailError('')
                }}
              />
              {emailError && <p id="request-email-error" className="request-error">{emailError}</p>}
            </div>

            <input ref={trapRef} className="request-trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            {!FEEDBACK_ENDPOINT && (
              <p className="request-notice">
                {import.meta.env.DEV
                  ? 'Not connected yet: set VITE_FEEDBACK_ENDPOINT and restart.'
                  : <>Suggestions aren’t open here yet. Message me at {instagram} instead.</>}
              </p>
            )}
            {status === 'failed' && (
              <p className="request-notice request-notice--error" role="alert">
                That didn’t send, but your idea is still here. Try again, or message me at {instagram}.
              </p>
            )}

            <div className="request-actions">
              <button className="bevel-button" type="button" onClick={onClose}>Cancel</button>
              <button
                className="bevel-button primary-button"
                type="submit"
                disabled={!FEEDBACK_ENDPOINT}
                aria-disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Submit suggestion'}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}
