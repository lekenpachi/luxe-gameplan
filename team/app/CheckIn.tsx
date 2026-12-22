'use client'
import { useState } from 'react'

export const ITEMS: [string, string][] = [
  ['video', 'Watched the walkthrough video'],
  ['plan', 'Why we’re changing'],
  ['structure', 'The structure and the one rule'],
  ['journey', 'How a talent moves'],
  ['kayleigh', 'Kayleigh’s lane'],
  ['alex', 'Alex’s lane'],
  ['dashboard', 'The dashboard and how a task moves'],
  ['measure', 'How we measure'],
  ['meta', 'The Meta campaign (once it unlocks)'],
  ['guides', 'Read my guides in the dashboard'],
]

export default function CheckIn() {
  const [name, setName] = useState('')
  const [done, setDone] = useState<string[]>([])
  const [questions, setQuestions] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)

  const toggle = (k: string) => setDone(done.includes(k) ? done.filter((x) => x !== k) : [...done, k])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return setErr('Please add your name.')
    setBusy(true); setErr('')
    const r = await fetch('/checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, done, questions }) })
    const j = await r.json().catch(() => ({}))
    setBusy(false)
    if (!r.ok) return setErr(j.error ?? 'Something went wrong. Try again.')
    setSent(true)
  }

  if (sent) {
    return (
      <div className="pl-done">
        <p className="pl-eyebrow">Check-in sent</p>
        <h3>Thanks, {name.trim().split(' ')[0]}. Danny has it.</h3>
        <p>{done.length === ITEMS.length ? 'You’ve covered everything.' : `You’ve covered ${done.length} of ${ITEMS.length}. Send another check-in when you finish the rest.`} We’ll talk through your questions on our check-in call.</p>
      </div>
    )
  }

  return (
    <form className="pl-sign" onSubmit={submit}>
      <fieldset className="pl-q">
        <legend>What I’ve studied</legend>
        <div className="pl-ck">
          {ITEMS.map(([k, label]) => (
            <label key={k} className={'pl-ckbox' + (done.includes(k) ? ' on' : '')}>
              <input type="checkbox" checked={done.includes(k)} onChange={() => toggle(k)} />
              <span aria-hidden className="pl-ckmark">{done.includes(k) ? '✓' : ''}</span>{label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="pl-field">Questions or concerns for our check-in call (optional)<textarea value={questions} onChange={(e) => setQuestions(e.target.value)} rows={4} maxLength={4000} /></label>
      <label className="pl-field">Your name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" /></label>
      {err && <p className="pl-err">{err}</p>}
      <button className="pl-btn" disabled={busy}>{busy ? 'Sending…' : 'Send my check-in'}</button>
    </form>
  )
}
