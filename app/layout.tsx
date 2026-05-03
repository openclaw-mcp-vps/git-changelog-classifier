import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Git Changelog Classifier — Auto-categorize commits into changelogs',
  description: 'Analyze git commits and automatically categorize into Features, Fixes, and Breaking Changes for clean changelog generation. Built for engineering and release managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="73135212-2db0-43fa-8401-db4e1d709abc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
