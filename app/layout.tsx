import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Domain Search Hijack Alerter',
  description: 'Alerts when registrars hijack your domain searches. Monitor registrars and get notified when they register domains you searched for but did not buy.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4e6bb80e-c234-4fc0-8db3-c1786e631663"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
