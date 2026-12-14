import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'

export const TEAM_COOKIE = 'luxe_team'

// The passcode and check-ins are handled by Argenté's public team-page functions.
// This passcode is separate from the leadership game plan's.
export const argente = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } })

export async function checkPass(pass: string) {
  if (!pass) return false
  const { data } = await argente().rpc('team_ok', { p: pass })
  return data === true
}

export async function teamUnlocked(): Promise<{ ok: boolean; pass: string }> {
  const pass = (await cookies()).get(TEAM_COOKIE)?.value ?? ''
  return { ok: await checkPass(pass), pass }
}
