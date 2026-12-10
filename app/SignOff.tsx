'use client'
import { useState } from 'react'

const CHOICES = ['Approved', 'Approved with changes', 'Not yet'] as const
const QUESTIONS = [
  { k: 'd1', n: '01', q: 'My read', d: 'Is my read of where the department stands correct?' },
  { k: 'd2', n: '02', q: 'The structure', d: 'Can I organize the department the way it’s laid out here?' },
  { k: 'd3', n: '03', q: 'The green light', d: 'Can we start executing?' },
] as const

export default function SignOff() {
  const [name, setName] = useState('')
  const [ans, setAns] = useState<Record<string, string>>({})
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [done, setDone] = useState<null | boolean>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return setErr('Please add your name.')
    if (QUESTIONS.some((q) => !ans[q.k])) return setErr('Please answer all three.')
    setBusy(true); setErr('')
    const r = await fetch('/signoff', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, ...ans, notes }) })
    const j = await r.json().catch(() => ({}))
    setBusy(false)
    if (!r.ok) return setErr(j.error ?? 'Something went wrong. Try again.')
    setDone(!!j.green)
  }

  if (done !== null) {
    return done ? (
      <div className="pl-done">
        <p className="pl-eyebrow">Green light</p>
        <h3>Thank you, {name.split(' ')[0]}. We&rsquo;re cleared to execute.</h3>
        <p>Your answers are saved and Danny has them. The next step is your dashboard account: the first tasks are already waiting for you in Approvals.</p>
        <a className="pl-btn" href="https://argente-alpha.vercel.app/signup">Create your account</a>
        <p className="pl-mut pl-small">Use the email address Danny has on file for you.</p>
      </div>
    ) : (
      <div className="pl-done">
        <p className="pl-eyebrow">Saved</p>
        <h3>Thank you, {name.split(' ')[0]}. Your answers are with Danny.</h3>
        <p>He&rsquo;ll follow up on anything marked &ldquo;Not yet&rdquo; and come back with a revised plan.</p>
      </div>
    )
  }

  return (
    <form className="pl-sign" onSubmit={submit}>
      {QUESTIONS.map((q) => (
        <fieldset key={q.k} className="pl-q">
          <legend><span className="pl-num">{q.n}</span>{q.q}</legend>
          <p className="pl-mut">{q.d}</p>
          <div className="pl-choices" role="radiogroup" aria-label={q.q}>
            {CHOICES.map((c) => (
              <label key={c} className={'pl-choice' + (ans[q.k] === c ? ' on' : '') + (c === 'Not yet' ? ' no' : '')}>
                <input type="radio" name={q.k} value={c} checked={ans[q.k] === c} onChange={() => setAns({ ...ans, [q.k]: c })} />{c}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <label className="pl-field">Notes or changes (optional)<textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} maxLength={2000} /></label>
      <label className="pl-field">Your name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" /></label>
      {err && <p className="pl-err">{err}</p>}
      <button className="pl-btn" disabled={busy}>{busy ? 'Saving…' : 'Submit my sign-off'}</button>
    </form>
  )
}
