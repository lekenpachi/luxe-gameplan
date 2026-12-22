import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/bodoni-moda'
import '@fontsource-variable/manrope'

export const metadata: Metadata = { title: 'Luxe Marketing · Team Game Plan', robots: { index: false, follow: false } }
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0b090c' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#0b090c', ['--font-display' as string]: "'Bodoni Moda Variable'", ['--font-sans' as string]: "'Manrope Variable'" }}>{children}</body>
    </html>
  )
}
