export interface User {
  id: string
  email: string
  created_at: string
}

export interface Conversation {
  id: string
  user_id: string
  title: string
  created_at: string
  updated_at: string
  message_count?: number
}

export interface Message {
  id: string
  conversation_id: string
  user_id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}

export interface TutorResponse {
  corrected: string
  explanation: string
  response: string
  question: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  tutorData?: TutorResponse
  created_at: string
}
