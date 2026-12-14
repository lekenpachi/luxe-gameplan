import { NextResponse, type NextRequest } from 'next/server'
import { argente, teamUnlocked } from '@/lib/team'

export async function POST(req: NextRequest) {
  const { ok, pass } = await teamUnlocked()
  if (!ok) return NextResponse.json({ error: 'Your session expired. Reload the page and enter the passcode again.' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  const done = Array.isArray(b.done) ? b.done.slice(0, 10).map((x: unknown) => String(x).slice(0, 40)) : []
  const { error } = await argente().rpc('submit_team_checkin', { p: pass, p_name: String(b.name ?? '').slice(0, 200), p_done: done, p_questions: String(b.questions ?? '').slice(0, 4000) })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ ok: true })
}
