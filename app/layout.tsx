import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--geist-mono' })

export const metadata: Metadata = {
  title: 'Equity Ledger — CPP Investments FY2026',
  description: 'Search CPP Investments’ foreign publicly traded equity holdings as at March 31, 2026, by company name.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/ledger.svg' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#f3f5f1',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background light">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
