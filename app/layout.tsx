import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Telecom Business Planner - In Salah',
  description: 'Business opportunities for telecommunications and network engineering in In Salah, Algeria',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
