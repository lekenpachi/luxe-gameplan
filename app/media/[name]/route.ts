import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { planUnlocked } from '@/lib/plan'

const TYPES: Record<string, string> = { '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4' }

// Demo media is served only to visitors who have entered the passcode.
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  if (!/^[a-z0-9-]+\.(jpg|png|mp4)$/.test(name)) return new NextResponse('Not found', { status: 404 })
  if (!(await planUnlocked()).ok) return new NextResponse('Not found', { status: 404 })
  try {
    const buf = await readFile(path.join(process.cwd(), 'media', name))
    return new NextResponse(new Uint8Array(buf), { headers: { 'Content-Type': TYPES[path.extname(name)], 'Cache-Control': 'private, max-age=3600' } })
  } catch { return new NextResponse('Not found', { status: 404 }) }
}
