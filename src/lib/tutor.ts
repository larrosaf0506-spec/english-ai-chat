import type { TutorResponse } from '@/types'

// ─── Demo mode (sin API key) ───────────────────────────────────────────────

const DEMO_CORRECTIONS: Record<string, TutorResponse> = {
  default: {
    corrected: 'Great sentence! Keep practicing.',
    explanation: 'Tu oración está bien formada. Sigue así.',
    response: "That's a great effort! I can see you're making progress.",
    question: 'Can you tell me more about your daily routine?',
  },
}

function generateDemoResponse(userMessage: string): TutorResponse {
  const msg = userMessage.toLowerCase()

  // Past continuous errors
  if (msg.includes('was play') || msg.includes('were play')) {
    const verb = msg.includes('was play') ? 'was' : 'were'
    const corrected = userMessage.replace(/was play|were play/gi, `${verb} playing`)
    return {
      corrected,
      explanation: `Después de "${verb}" usamos el verbo en forma continua (verbo + ing). Por ejemplo: "I was playing football" no "I was play football".`,
      response: "That's great! Practice makes perfect.",
      question: 'How often do you play sports?',
    }
  }

  // "I have" errors
  if (msg.includes('i has')) {
    return {
      corrected: userMessage.replace(/i has/gi, 'I have'),
      explanation: 'Con el pronombre "I" usamos "have", no "has". "Has" se usa con tercera persona (he, she, it).',
      response: "Good try! English pronouns can be tricky.",
      question: 'What do you have in your bag right now?',
    }
  }

  // Missing article
  if (/\bgo to school\b/i.test(msg) && !/\bgo to the school\b/i.test(msg)) {
    return {
      corrected: userMessage,
      explanation: 'En inglés se dice "go to school" (sin artículo) cuando hablas de la actividad de estudiar. Pero si hablas del edificio específico, sería "go to the school".',
      response: 'Interesting! Education is very important.',
      question: 'What is your favorite subject at school?',
    }
  }

  // Double negative
  if (msg.includes("don't have no") || msg.includes("don't got no")) {
    return {
      corrected: userMessage.replace(/don't have no|don't got no/gi, "don't have any"),
      explanation: 'En inglés no se usa la doble negación. En lugar de "don\'t have no", decimos "don\'t have any".',
      response: "No worries! Double negatives are a common mistake.",
      question: 'What things do you usually carry with you?',
    }
  }

  // Good message — give positive feedback
  return {
    corrected: userMessage.charAt(0).toUpperCase() + userMessage.slice(1) + (userMessage.endsWith('.') ? '' : '.'),
    explanation: 'Tu oración está bien escrita. ¡Excelente trabajo! Sigue practicando para mejorar tu fluidez.',
    response: "Well done! Your English is improving nicely.",
    question: 'Can you describe what you did yesterday?',
  }
}

// ─── OpenAI mode ───────────────────────────────────────────────────────────

async function generateOpenAIResponse(
  userMessage: string,
  history: { role: 'user' | 'assistant'; content: string }[]
): Promise<TutorResponse> {
  const OpenAI = (await import('openai')).default
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

  const systemPrompt = `You are an expert English tutor for Spanish-speaking students. 
When the student sends a message in English, you must respond with ONLY a valid JSON object with these exact keys:
{
  "corrected": "The corrected version of their sentence (keep it if perfect)",
  "explanation": "Brief explanation in SPANISH of any grammar mistakes found (or say their English was perfect)",
  "response": "A natural English reply that continues the conversation warmly",
  "question": "A follow-up question in English to keep the conversation going"
}

Rules:
- Always respond in valid JSON only, no markdown, no extra text.
- "explanation" must ALWAYS be in Spanish.
- "corrected", "response", and "question" must be in English.
- Be encouraging and friendly.
- If the sentence is correct, say so in the explanation.`

  const messages = [
    ...history.slice(-6).map(m => ({ role: m.role, content: m.content })),
    { role: 'user' as const, content: userMessage },
  ]

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: systemPrompt }, ...messages],
    temperature: 0.7,
    max_tokens: 500,
    response_format: { type: 'json_object' },
  })

  const raw = completion.choices[0].message.content ?? '{}'
  return JSON.parse(raw) as TutorResponse
}

// ─── Public API ────────────────────────────────────────────────────────────

export async function getTutorResponse(
  userMessage: string,
  history: { role: 'user' | 'assistant'; content: string }[] = []
): Promise<TutorResponse> {
  if (process.env.OPENAI_API_KEY) {
    try {
      return await generateOpenAIResponse(userMessage, history)
    } catch (err) {
      console.error('OpenAI error, falling back to demo:', err)
    }
  }
  return generateDemoResponse(userMessage)
}
