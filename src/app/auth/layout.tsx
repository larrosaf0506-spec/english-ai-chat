import Link from 'next/link'
import { MessageSquare } from 'lucide-react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="pointer-events-none fixed inset-0 bg-hero-glow" />
      <Link href="/" className="relative mb-8 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 shadow-lg shadow-brand-500/40">
          <MessageSquare className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-semibold text-white">English AI Chat</span>
      </Link>
      <div className="relative w-full max-w-md">
        {children}
      </div>
    </div>
  )
}
