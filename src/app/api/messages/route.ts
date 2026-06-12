import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getTutorResponse } from '@/lib/tutor'

// GET /api/messages?conversationId=xxx
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const conversationId = searchParams.get('conversationId')
  if (!conversationId) return NextResponse.json({ error: 'conversationId required' }, { status: 400 })

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

// POST /api/messages — send a message and get AI response
export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { conversationId, content } = await request.json()
  if (!conversationId || !content?.trim()) {
    return NextResponse.json({ error: 'conversationId and content required' }, { status: 400 })
  }

  // Verify the conversation belongs to this user
  const { data: conv } = await supabase
    .from('conversations')
    .select('id')
    .eq('id', conversationId)
    .eq('user_id', user.id)
    .single()

  if (!conv) return NextResponse.json({ error: 'Conversation not found' }, { status: 404 })

  // Save user message
  const { data: userMsg, error: userMsgErr } = await supabase
    .from('messages')
    .insert({ conversation_id: conversationId, user_id: user.id, role: 'user', content: content.trim() })
    .select()
    .single()

  if (userMsgErr) return NextResponse.json({ error: userMsgErr.message }, { status: 500 })

  // Get conversation history for context
  const { data: history } = await supabase
    .from('messages')
    .select('role, content')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true })
    .limit(12)

  const historyForAI = (history ?? []).map((m: { role: string; content: string }) => ({
    role: m.role as 'user' | 'assistant',
    content: m.content,
  }))

  // Get AI tutor response
  const tutorData = await getTutorResponse(content.trim(), historyForAI)

  // Format assistant message content
  const assistantContent = JSON.stringify(tutorData)

  // Save assistant message
  const { data: assistantMsg, error: assistantMsgErr } = await supabase
    .from('messages')
    .insert({
      conversation_id: conversationId,
      user_id: user.id,
      role: 'assistant',
      content: assistantContent,
    })
    .select()
    .single()

  if (assistantMsgErr) return NextResponse.json({ error: assistantMsgErr.message }, { status: 500 })

  // Update conversation updated_at and auto-title if this is the first message
  const isFirst = (history?.length ?? 0) <= 1
  const updateData: Record<string, string> = { updated_at: new Date().toISOString() }
  if (isFirst) {
    updateData.title = content.trim().slice(0, 50)
  }

  await supabase.from('conversations').update(updateData).eq('id', conversationId)

  return NextResponse.json({
    userMessage: userMsg,
    assistantMessage: assistantMsg,
    tutorData,
  })
}
