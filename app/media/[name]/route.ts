import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { planUnlocked } from '@/lib/plan'

const TYPES: Record<string, string> = { '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.pdf': 'application/pdf' }

// Demo media is served only to visitors who have entered the passcode.
// Byte ranges are supported so the video plays on iPhone and iPad (Safari requires them).
export async function GET(req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  if (!/^[a-z0-9-]+\.(jpg|png|mp4|pdf)$/.test(name)) return new NextResponse('Not found', { status: 404 })
  if (!(await planUnlocked()).ok) return new NextResponse('Not found', { status: 404 })
  let buf: Buffer
  try { buf = await readFile(path.join(process.cwd(), 'media', name)) } catch { return new NextResponse('Not found', { status: 404 }) }
  const size = buf.length
  const base: Record<string, string> = { 'Content-Type': TYPES[path.extname(name)], ...(name.endsWith('.pdf') ? { 'Content-Disposition': `inline; filename="${name}"` } : {}), 'Accept-Ranges': 'bytes', 'Cache-Control': 'private, max-age=3600' }
  const range = req.headers.get('range')
  const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim())
  if (m && (m[1] || m[2])) {
    let start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]))
    let end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1
    if (start >= size || start > end) return new NextResponse(null, { status: 416, headers: { ...base, 'Content-Range': `bytes */${size}` } })
    const chunk = buf.subarray(start, end + 1)
    return new NextResponse(new Uint8Array(chunk), { status: 206, headers: { ...base, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(chunk.length) } })
  }
  return new NextResponse(new Uint8Array(buf), { headers: { ...base, 'Content-Length': String(size) } })
}
