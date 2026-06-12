import Link from 'next/link'
import {
  MessageSquare, Zap, BookOpen, Star, ChevronDown,
  CheckCircle2, ArrowRight, Globe, Users, TrendingUp
} from 'lucide-react'

const benefits = [
  {
    icon: Zap,
    title: 'Instant corrections',
    description: 'Every message you send is analyzed and corrected in real time. No waiting, no guessing.',
  },
  {
    icon: BookOpen,
    title: 'Explanations in Spanish',
    description: 'Understand exactly why something is wrong — explained clearly in your native language.',
  },
  {
    icon: MessageSquare,
    title: 'Real conversation flow',
    description: 'The AI responds naturally and keeps the conversation going so you practice speaking, not just writing.',
  },
  {
    icon: TrendingUp,
    title: 'Persistent history',
    description: 'All your chats are saved. Review past conversations to see how much you\'ve improved.',
  },
  {
    icon: Globe,
    title: 'Practice anytime',
    description: 'No schedules, no appointments. Open a new chat whenever you have 5 minutes to spare.',
  },
  {
    icon: Users,
    title: 'Built for Spanish speakers',
    description: 'Designed specifically for students who speak Spanish and want to master English.',
  },
]

const steps = [
  {
    step: '1',
    title: 'Write something in English',
    description: 'Type any sentence — it can have mistakes. The AI is here to help, not judge.',
    example: '"Yesterday I go to the market..."',
  },
  {
    step: '2',
    title: 'Get instant feedback',
    description: 'See the corrected version and a clear explanation of what was wrong.',
    example: '"Yesterday I went to the market."',
  },
  {
    step: '3',
    title: 'Continue the conversation',
    description: 'The AI replies naturally in English and asks a follow-up question to keep you practicing.',
    example: '"What did you buy at the market?"',
  },
]

const faqs = [
  {
    q: 'Do I need to know English to start?',
    a: 'Not at all. You can write at any level — beginner to advanced. The AI adapts to where you are.',
  },
  {
    q: 'Is this a real AI or a simple chatbot?',
    a: 'It uses GPT-4o mini, one of the most advanced language models available. The quality of corrections and explanations is genuinely high.',
  },
  {
    q: 'Are the explanations really in Spanish?',
    a: 'Yes — always. Grammar explanations are written in Spanish so you understand them fully, not just partially.',
  },
  {
    q: 'Is my conversation history saved?',
    a: 'Yes. Every conversation is linked to your account and stays there until you delete it. You can review past chats any time.',
  },
  {
    q: 'What if I\'m already intermediate or advanced?',
    a: 'The AI scales with you. Even advanced learners find value in catching subtle grammar issues, improving idioms, and practicing natural flow.',
  },
  {
    q: 'Can I use it on my phone?',
    a: 'Yes. The interface is fully responsive and works great on mobile — no app download needed.',
  },
]

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 bg-hero-glow" />

      {/* ── Nav ─────────────────────────────────────────────────────── */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 shadow-lg shadow-brand-500/40">
            <MessageSquare className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold text-white">English AI Chat</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#benefits" className="transition-colors hover:text-white">Benefits</a>
          <a href="#how-it-works" className="transition-colors hover:text-white">How it works</a>
          <a href="#faq" className="transition-colors hover:text-white">FAQ</a>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/auth/login" className="btn-ghost text-slate-300">
            Sign in
          </Link>
          <Link href="/auth/register" className="btn-primary">
            Start free
          </Link>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="relative mx-auto max-w-5xl px-6 pb-24 pt-24 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse-slow" />
          AI-powered English practice
        </div>

        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
          Write in English.
          <br />
          <span className="bg-gradient-to-r from-brand-400 to-violet-400 bg-clip-text text-transparent">
            Learn from every word.
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
          Send a message, get it corrected instantly, and receive a clear explanation in Spanish.
          Then keep the conversation going with an AI tutor that never gets tired.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/auth/register" className="btn-primary px-8 py-3.5 text-base">
            Start practicing — it's free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/auth/login" className="btn-secondary px-8 py-3.5 text-base">
            Sign in to your account
          </Link>
        </div>

        {/* Demo preview card */}
        <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-surface-border bg-surface-card p-1 shadow-2xl shadow-black/50">
          <div className="flex items-center gap-2 border-b border-surface-border px-4 py-3">
            <div className="h-3 w-3 rounded-full bg-red-500/60" />
            <div className="h-3 w-3 rounded-full bg-amber-500/60" />
            <div className="h-3 w-3 rounded-full bg-green-500/60" />
            <span className="ml-2 text-xs text-slate-500">English AI Chat</span>
          </div>
          <div className="space-y-4 p-5 text-left">
            {/* User message */}
            <div className="flex justify-end">
              <div className="max-w-xs rounded-2xl rounded-br-sm bg-brand-600 px-4 py-3 text-sm text-white">
                i was play football yesterday
              </div>
            </div>
            {/* AI response */}
            <div className="space-y-2">
              <div className="rounded-2xl rounded-tl-sm border border-surface-border bg-surface px-4 py-3 text-sm">
                <div className="mb-2 flex items-center gap-2">
                  <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-medium text-green-400">
                    ✓ Corrected
                  </span>
                </div>
                <p className="font-medium text-white">I was playing football yesterday.</p>
              </div>
              <div className="rounded-xl bg-amber-500/10 px-4 py-3 text-sm">
                <span className="text-xs font-medium text-amber-400">Explicación</span>
                <p className="mt-1 text-slate-300">Después de "was" usamos el verbo en forma continua (verbo + ing).</p>
              </div>
              <div className="rounded-xl border border-surface-border bg-surface px-4 py-3 text-sm text-slate-200">
                That's awesome! Football is such an exciting sport. 🏈
                <br />
                <span className="mt-1 block text-brand-300">What position do you usually play?</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────────────── */}
      <section id="benefits" className="relative mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">Why it works</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Everything you need to actually improve
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="card group transition-all hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/10">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 transition-colors group-hover:bg-brand-500/25">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold text-white">{b.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section id="how-it-works" className="relative mx-auto max-w-5xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">Simple loop</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            How the practice session works
          </h2>
        </div>

        <div className="space-y-6">
          {steps.map((s, i) => (
            <div key={s.step} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white shadow-lg shadow-brand-500/30">
                  {s.step}
                </div>
                {i < steps.length - 1 && (
                  <div className="mt-2 h-full w-px bg-surface-border" />
                )}
              </div>
              <div className="card mb-2 flex-1">
                <h3 className="mb-1 font-semibold text-white">{s.title}</h3>
                <p className="mb-3 text-sm text-slate-400">{s.description}</p>
                <div className="rounded-lg bg-surface px-3 py-2 text-sm font-mono text-brand-300">
                  {s.example}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Social proof ─────────────────────────────────────────────── */}
      <section className="relative mx-auto max-w-5xl px-6 py-16">
        <div className="card text-center">
          <div className="mb-4 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <blockquote className="mx-auto mb-4 max-w-2xl text-lg text-slate-300">
            &ldquo;After just two weeks of daily practice, my boss noticed I was writing better emails in English.
            The explanations in Spanish finally made grammar rules click for me.&rdquo;
          </blockquote>
          <p className="text-sm text-slate-500">— María G., Marketing Manager, Buenos Aires</p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section id="faq" className="relative mx-auto max-w-3xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">FAQ</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">Common questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="card group cursor-pointer transition-all hover:border-brand-500/30"
            >
              <summary className="flex items-center justify-between gap-4 list-none font-medium text-white">
                {faq.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="relative mx-auto max-w-4xl px-6 py-20 text-center">
        <div className="card border-brand-500/20 bg-gradient-to-br from-brand-950 to-surface-card">
          <div className="mb-4 flex justify-center gap-2 text-sm text-brand-300">
            <CheckCircle2 className="h-4 w-4" />
            Free to start · No credit card needed
          </div>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Your English won't improve by itself.
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-slate-400">
            Start a conversation right now. Every message you write is a small step toward fluency.
          </p>
          <Link href="/auth/register" className="btn-primary px-10 py-4 text-base">
            Create your free account
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t border-surface-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-500">
              <MessageSquare className="h-3 w-3 text-white" />
            </div>
            <span className="font-medium text-slate-400">English AI Chat</span>
          </div>
          <p>© {new Date().getFullYear()} English AI Chat. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
