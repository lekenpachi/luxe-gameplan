import { NextResponse, type NextRequest } from 'next/server'
import { argente, planUnlocked } from '@/lib/plan'

export async function POST(req: NextRequest) {
  const { ok, pass } = await planUnlocked()
  if (!ok) return NextResponse.json({ error: 'Your session expired. Reload the page and enter the passcode again.' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  const { data, error } = await argente().rpc('submit_plan_signoff', { p: pass, p_name: String(b.name ?? ''), p_d1: String(b.d1 ?? ''), p_d2: String(b.d2 ?? ''), p_d3: String(b.d3 ?? ''), p_notes: String(b.notes ?? '') })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ green: data === true })
}
