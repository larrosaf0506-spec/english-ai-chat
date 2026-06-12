import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'English AI Chat — Practice English with AI',
  description: 'Improve your English with instant corrections, explanations in Spanish, and real conversation practice powered by AI.',
  keywords: 'english practice, learn english, AI tutor, english corrections',
  openGraph: {
    title: 'English AI Chat',
    description: 'Practice English with an AI tutor. Get instant corrections and explanations in Spanish.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-surface text-slate-100">
        {children}
      </body>
    </html>
  )
}
