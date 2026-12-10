import type { Metadata } from 'next'
import { planUnlocked } from '@/lib/plan'
import PlanContent from './PlanContent'
import './plan.css'

export const metadata: Metadata = { title: 'LUXE Marketing · Game Plan' }
export const dynamic = 'force-dynamic'

export default async function PlanPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { ok } = await planUnlocked()
  const { e } = await searchParams
  if (!ok) {
    return (
      <main className="pl pl-gate">
        <form method="post" action="/unlock" className="pl-gate-card">
          <p className="pl-eyebrow">LUXE Marketing · Confidential</p>
          <h1>The Game Plan</h1>
          <p className="pl-mut">Enter the passcode Danny sent you.</p>
          <input name="passcode" type="password" autoComplete="current-password" aria-label="Passcode" placeholder="Passcode" required autoFocus />
          {e && <p className="pl-err">That passcode isn&rsquo;t right. Try again.</p>}
          <button className="pl-btn">Open the plan</button>
        </form>
      </main>
    )
  }
  return <PlanContent />
}
