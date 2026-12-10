import { NextResponse, type NextRequest } from 'next/server'
import { checkPass, PLAN_COOKIE } from '@/lib/plan'

export async function POST(req: NextRequest) {
  const form = await req.formData()
  const pass = String(form.get('passcode') ?? '').slice(0, 200)
  const url = new URL('/', req.url)
  if (!(await checkPass(pass))) { url.searchParams.set('e', '1'); return NextResponse.redirect(url, 303) }
  const res = NextResponse.redirect(url, 303)
  res.cookies.set(PLAN_COOKIE, pass, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 14 })
  return res
}
