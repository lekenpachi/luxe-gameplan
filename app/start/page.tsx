import type { Metadata } from 'next'
import { planUnlocked } from '@/lib/plan'
import Hub from './Hub'
import '../plan.css'

export const metadata: Metadata = { title: 'LUXE Marketing · Start here' }
export const dynamic = 'force-dynamic'

export default async function StartPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { ok } = await planUnlocked()
  const { e } = await searchParams
  if (!ok) {
    return (
      <main className="pl pl-gate">
        <form method="post" action="/unlock" className="pl-gate-card">
          <p className="pl-eyebrow">LUXE Marketing · Leadership</p>
          <h1>Start here</h1>
          <p className="pl-mut">Everything built for the marketing department, in one place. Enter the passcode Danny sent you.</p>
          <input type="hidden" name="next" value="/start" />
          <input name="passcode" type="password" autoComplete="current-password" aria-label="Passcode" placeholder="Passcode" required autoFocus />
          {e && <p className="pl-err">That passcode isn&rsquo;t right. Try again.</p>}
          <button className="pl-btn">Open</button>
        </form>
      </main>
    )
  }
  return <Hub />
}
