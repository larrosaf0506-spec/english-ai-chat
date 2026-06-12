import { MessageSquare, Sparkles } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 text-center px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/15">
        <MessageSquare className="h-8 w-8 text-brand-400" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-white">Ready to practice?</h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
          Start a new conversation and write anything in English. Your AI tutor will correct it, explain mistakes in Spanish, and keep the conversation going.
        </p>
      </div>
      <div className="flex flex-col gap-3 text-left">
        {[
          'Tell me about your day',
          'Describe your favorite movie',
          'What did you do last weekend?',
        ].map((prompt) => (
          <div
            key={prompt}
            className="flex items-center gap-3 rounded-xl border border-surface-border bg-surface-card px-4 py-3 text-sm text-slate-300"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-brand-400" />
            {prompt}
          </div>
        ))}
      </div>
    </div>
  )
}
