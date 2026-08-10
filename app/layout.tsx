import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Crystal Clear Cleaning Co. | Rothesay, New Brunswick',
  description:
    'Professional residential and commercial cleaning services in Rothesay, Quispamsis, Saint John and the greater Kennebecasis Valley. Sparkling spaces. Peace of mind.',
  keywords: [
    'cleaning services Rothesay',
    'house cleaning New Brunswick',
    'commercial cleaning Saint John',
    'Kennebecasis Valley cleaners',
    'deep cleaning Quispamsis',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Crystal Clear Cleaning Co. | Rothesay, New Brunswick',
    description:
      'Sparkling spaces. Peace of mind. Trusted home and office cleaning across the Kennebecasis Valley.',
    type: 'website',
    locale: 'en_CA',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1e3a5f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
