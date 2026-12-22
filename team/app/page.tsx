import type { Metadata } from 'next'
import { teamUnlocked } from '@/lib/team'
import TeamContent from './TeamContent'
import './plan.css'

export const metadata: Metadata = { title: 'Luxe Marketing · Team Game Plan' }
export const dynamic = 'force-dynamic'

export default async function TeamPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { ok } = await teamUnlocked()
  const { e } = await searchParams
  if (!ok) {
    return (
      <main className="pl pl-gate">
        <form method="post" action="/unlock" className="pl-gate-card">
          <p className="pl-eyebrow">Luxe Marketing · Team</p>
          <h1>Team Game Plan</h1>
          <p className="pl-mut">Enter the passcode Danny sent you.</p>
          <input name="passcode" type="password" autoComplete="current-password" aria-label="Passcode" placeholder="Passcode" required autoFocus />
          {e && <p className="pl-err">That passcode isn&rsquo;t right. Try again.</p>}
          <button className="pl-btn">Open the game plan</button>
        </form>
      </main>
    )
  }
  return <TeamContent />
}
