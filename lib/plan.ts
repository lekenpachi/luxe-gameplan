import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'

// Renamed with the 6-hour limit so passcodes remembered under the old 14-day rule stop working.
export const PLAN_COOKIE = 'luxe_plan_s'

// Passcode and sign-offs are handled by Argenté's public sign-off functions.
export const argente = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } })

export async function checkPass(pass: string) {
  if (!pass) return false
  const { data } = await argente().rpc('plan_ok', { p: pass })
  return data === true
}

export async function planUnlocked(): Promise<{ ok: boolean; pass: string }> {
  const pass = (await cookies()).get(PLAN_COOKIE)?.value ?? ''
  return { ok: await checkPass(pass), pass }
}
