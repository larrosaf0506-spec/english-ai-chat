'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Send, Loader2, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react'
import type { Message, TutorResponse } from '@/types'
import { cn } from '@/lib/utils'

interface ParsedMessage extends Message {
  tutorData?: TutorResponse
}

function parseTutorData(content: string): TutorResponse | null {
  try {
    return JSON.parse(content)
  } catch {
    return null
  }
}

function TutorCard({ data }: { data: TutorResponse }) {
  return (
    <div className="space-y-2 max-w-2xl">
      {/* Corrected version */}
      <div className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3">
        <div className="mb-1.5 flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-green-400" />
          <span className="text-xs font-semibold uppercase tracking-wide text-green-400">Corrected</span>
        </div>
        <p className="text-sm font-medium text-white">{data.corrected}</p>
      </div>

      {/* Explanation in Spanish */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3">
        <div className="mb-1.5 flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-400">Explicación</span>
        </div>
        <p className="text-sm leading-relaxed text-slate-200">{data.explanation}</p>
      </div>

      {/* Response */}
      <div className="rounded-xl border border-surface-border bg-surface-card px-4 py-3">
        <p className="text-sm text-slate-200">{data.response}</p>
        {data.question && (
          <p className="mt-2 text-sm font-medium text-brand-300">{data.question}</p>
        )}
      </div>
    </div>
  )
}

export default function ChatWindow({ conversationId }: { conversationId: string }) {
  const [messages, setMessages] = useState<ParsedMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [showScrollBtn, setShowScrollBtn] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = useCallback((smooth = true) => {
    bottomRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
  }, [])

  useEffect(() => {
    async function fetchMessages() {
      setLoading(true)
      const res = await fetch(`/api/messages?conversationId=${conversationId}`)
      if (res.ok) {
        const data: Message[] = await res.json()
        const parsed = data.map(m => ({
          ...m,
          tutorData: m.role === 'assistant' ? parseTutorData(m.content) ?? undefined : undefined,
        }))
        setMessages(parsed)
      }
      setLoading(false)
      setTimeout(() => scrollToBottom(false), 50)
    }
    fetchMessages()
  }, [conversationId, scrollToBottom])

  useEffect(() => {
    if (!loading) scrollToBottom()
  }, [messages, loading, scrollToBottom])

  function handleScroll() {
    const el = scrollRef.current
    if (!el) return
    const isNearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 120
    setShowScrollBtn(!isNearBottom)
  }

  async function sendMessage() {
    const text = input.trim()
    if (!text || sending) return

    const tempId = `temp-${Date.now()}`
    const tempMsg: ParsedMessage = {
      id: tempId,
      conversation_id: conversationId,
      user_id: '',
      role: 'user',
      content: text,
      created_at: new Date().toISOString(),
    }

    setMessages(prev => [...prev, tempMsg])
    setInput('')
    setSending(true)
    inputRef.current?.focus()

    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversationId, content: text }),
    })

    if (res.ok) {
      const { userMessage, assistantMessage, tutorData } = await res.json()
      setMessages(prev => [
        ...prev.filter(m => m.id !== tempId),
        userMessage,
        { ...assistantMessage, tutorData },
      ])
    }

    setSending(false)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-slate-500" />
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      {/* Messages */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-6 space-y-6"
      >
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center gap-3">
            <p className="text-slate-500 text-sm">Write your first message in English to start practicing.</p>
            <div className="text-xs text-slate-600">Press Enter to send · Shift+Enter for new line</div>
          </div>
        )}

        {messages.map(msg => (
          <div key={msg.id} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
            {msg.role === 'user' ? (
              <div className="max-w-sm rounded-2xl rounded-br-sm bg-brand-600 px-4 py-3 text-sm text-white shadow-md">
                {msg.content}
              </div>
            ) : (
              <div className="w-full max-w-2xl">
                {msg.tutorData ? (
                  <TutorCard data={msg.tutorData} />
                ) : (
                  <div className="rounded-2xl rounded-tl-sm border border-surface-border bg-surface-card px-4 py-3 text-sm text-slate-200">
                    {msg.content}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {sending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-surface-border bg-surface-card px-4 py-3 text-sm text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing your message…
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Scroll to bottom button */}
      {showScrollBtn && (
        <div className="absolute bottom-24 right-8">
          <button
            onClick={() => scrollToBottom()}
            className="btn-secondary rounded-full p-2 shadow-lg"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-surface-border bg-surface-card px-4 py-4">
        <div className="flex items-end gap-3 rounded-2xl border border-surface-border bg-surface px-4 py-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20 transition-all">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write something in English…"
            rows={1}
            className="flex-1 resize-none bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none max-h-36"
            style={{ fieldSizing: 'content' } as React.CSSProperties}
            disabled={sending}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || sending}
            className={cn(
              'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all',
              input.trim() && !sending
                ? 'bg-brand-500 text-white hover:bg-brand-400 active:scale-95'
                : 'bg-surface-hover text-slate-600'
            )}
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-slate-600">
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  )
}
