import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Preparation Tracker',
  description: 'Track your interview preparation progress with custom templates',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark bg-background">
      <body className="text-foreground">{children}</body>
    </html>
  )
}
