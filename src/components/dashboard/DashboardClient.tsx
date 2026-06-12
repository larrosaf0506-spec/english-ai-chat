'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import type { User } from '@supabase/supabase-js'
import type { Conversation } from '@/types'
import { createClient } from '@/lib/supabase/client'
import { formatDate, truncate, cn } from '@/lib/utils'
import {
  MessageSquare, Plus, Trash2, Pencil, Check, X,
  LogOut, Menu, ChevronLeft, Loader2
} from 'lucide-react'

interface Props {
  user: User
  children: React.ReactNode
}

export default function DashboardClient({ user, children }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const fetchConversations = useCallback(async () => {
    const res = await fetch('/api/conversations')
    if (res.ok) {
      const data = await res.json()
      setConversations(data)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchConversations()
  }, [fetchConversations, pathname])

  async function createConversation() {
    setCreating(true)
    const res = await fetch('/api/conversations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'New conversation' }),
    })
    if (res.ok) {
      const conv = await res.json()
      setConversations(prev => [conv, ...prev])
      router.push(`/dashboard/chat/${conv.id}`)
    }
    setCreating(false)
  }

  async function deleteConversation(id: string) {
    await fetch(`/api/conversations/${id}`, { method: 'DELETE' })
    setConversations(prev => prev.filter(c => c.id !== id))
    if (pathname === `/dashboard/chat/${id}`) {
      router.push('/dashboard')
    }
  }

  async function renameConversation(id: string) {
    if (!renameValue.trim()) return setRenamingId(null)
    await fetch(`/api/conversations/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: renameValue.trim() }),
    })
    setConversations(prev =>
      prev.map(c => c.id === id ? { ...c, title: renameValue.trim() } : c)
    )
    setRenamingId(null)
  }

  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  const activeId = pathname.split('/dashboard/chat/')[1]

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      {/* Sidebar */}
      <aside className={cn(
        'flex flex-col border-r border-surface-border bg-surface-card transition-all duration-300',
        sidebarOpen ? 'w-72' : 'w-0 overflow-hidden'
      )}>
        {/* Header */}
        <div className="flex items-center gap-2.5 border-b border-surface-border px-4 py-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500">
            <MessageSquare className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-semibold text-white">English AI Chat</span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto text-slate-500 hover:text-slate-300 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        {/* New chat button */}
        <div className="p-3">
          <button
            onClick={createConversation}
            disabled={creating}
            className="btn-primary w-full justify-center"
          >
            {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            New chat
          </button>
        </div>

        {/* Conversations list */}
        <div className="flex-1 overflow-y-auto px-2 pb-2">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-5 w-5 animate-spin text-slate-500" />
            </div>
          ) : conversations.length === 0 ? (
            <p className="px-3 py-4 text-center text-xs text-slate-500">
              No conversations yet.<br />Start your first chat!
            </p>
          ) : (
            <div className="space-y-0.5">
              {conversations.map(conv => (
                <div
                  key={conv.id}
                  className={cn(
                    'group relative flex items-center rounded-lg px-3 py-2.5 transition-colors',
                    activeId === conv.id
                      ? 'bg-brand-500/15 text-white'
                      : 'text-slate-400 hover:bg-surface-hover hover:text-slate-200'
                  )}
                >
                  {renamingId === conv.id ? (
                    <div className="flex flex-1 items-center gap-1.5">
                      <input
                        autoFocus
                        value={renameValue}
                        onChange={e => setRenameValue(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') renameConversation(conv.id)
                          if (e.key === 'Escape') setRenamingId(null)
                        }}
                        className="flex-1 rounded bg-surface px-2 py-0.5 text-xs text-white outline-none ring-1 ring-brand-500"
                      />
                      <button onClick={() => renameConversation(conv.id)} className="text-green-400 hover:text-green-300">
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => setRenamingId(null)} className="text-red-400 hover:text-red-300">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Link
                        href={`/dashboard/chat/${conv.id}`}
                        className="flex-1 min-w-0"
                      >
                        <p className="truncate text-sm font-medium">{truncate(conv.title, 28)}</p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {formatDate(conv.updated_at)} · {conv.message_count ?? 0} msg
                        </p>
                      </Link>
                      <div className="ml-1 hidden shrink-0 items-center gap-0.5 group-hover:flex">
                        <button
                          onClick={() => { setRenamingId(conv.id); setRenameValue(conv.title) }}
                          className="rounded p-1 text-slate-500 hover:text-slate-300 transition-colors"
                          title="Rename"
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => deleteConversation(conv.id)}
                          className="rounded p-1 text-slate-500 hover:text-red-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User profile */}
        <div className="border-t border-surface-border p-3">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
              {user.email?.[0]?.toUpperCase() ?? 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-xs font-medium text-white">{user.email}</p>
            </div>
            <button
              onClick={signOut}
              className="text-slate-500 hover:text-red-400 transition-colors"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar (when sidebar closed) */}
        {!sidebarOpen && (
          <div className="flex items-center gap-3 border-b border-surface-border px-4 py-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="btn-ghost"
            >
              <Menu className="h-4 w-4" />
            </button>
            <button
              onClick={createConversation}
              disabled={creating}
              className="btn-ghost"
            >
              {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              New chat
            </button>
          </div>
        )}
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}
