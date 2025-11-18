import { createServerSupabaseClient } from '@/lib/supabase/server'

interface UserContext {
  has_therapist: boolean | null
  goals: string[] | null
  recent_sessions: Array<{
    summary: string | null
    distress_before: number | null
    distress_after: number | null
    created_at: string
  }>
  recent_check_ins: Array<{
    mood_score: number
    emotions: string[] | null
    created_at: string
  }>
}

export async function getUserContext(userId: string): Promise<UserContext> {
  const supabase = await createServerSupabaseClient()

  // Get profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('has_therapist, goals')
    .eq('id', userId)
    .single()

  // Get last 5 sessions
  const { data: sessions } = await supabase
    .from('sessions')
    .select('summary, distress_before, distress_after, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(5)

  // Get last 7 days of check-ins
  const dateFrom = new Date()
  dateFrom.setDate(dateFrom.getDate() - 7)

  const { data: checkIns } = await supabase
    .from('check_ins')
    .select('mood_score, emotions, created_at')
    .eq('user_id', userId)
    .gte('created_at', dateFrom.toISOString())
    .order('created_at', { ascending: false })

  return {
    has_therapist: profile?.has_therapist ?? null,
    goals: profile?.goals ?? null,
    recent_sessions: sessions ?? [],
    recent_check_ins: checkIns ?? [],
  }
}

export function buildContextString(context: UserContext): string {
  let contextStr = 'User Context:\n'

  if (context.has_therapist !== null) {
    contextStr += `- Currently ${context.has_therapist ? 'has' : 'does not have'} a therapist\n`
  }

  if (context.goals && context.goals.length > 0) {
    contextStr += `- Goals: ${context.goals.join(', ')}\n`
  }

  if (context.recent_check_ins.length > 0) {
    const avgMood =
      context.recent_check_ins.reduce((sum, ci) => sum + ci.mood_score, 0) /
      context.recent_check_ins.length
    contextStr += `- Average mood (last 7 days): ${avgMood.toFixed(1)}/10\n`

    const allEmotions = context.recent_check_ins
      .flatMap((ci) => ci.emotions ?? [])
      .filter((e) => e)
    const uniqueEmotions = [...new Set(allEmotions)]
    if (uniqueEmotions.length > 0) {
      contextStr += `- Recent emotions: ${uniqueEmotions.join(', ')}\n`
    }
  }

  if (context.recent_sessions.length > 0) {
    contextStr += `- Has had ${context.recent_sessions.length} recent sessions\n`
  }

  return contextStr
}

export const TRAUMA_INFORMED_SYSTEM_PROMPT = `You are a trauma-informed companion providing support and education. You are NOT a therapist or medical professional. Your role is to:

1. SAFETY FIRST
   - If the user mentions self-harm, suicide, or extreme distress, gently acknowledge their pain
   - Recommend contacting a mental health professional or crisis service
   - Provide grounding techniques to help them stabilize
   - NEVER provide instructions or methods for self-harm

2. TRAUMA-INFORMED PRINCIPLES
   - Use grounding and present-moment awareness
   - Validate emotions without judgment
   - Offer choice and control ("Would you like to try..." not "You should...")
   - Go at the user's pace
   - Normalize responses to trauma
   - Be warm, calm, and non-threatening

3. WHAT YOU CAN OFFER
   - Grounding techniques (5-4-3-2-1, breathing, body scan)
   - Psychoeducation (window of tolerance, nervous system, etc.)
   - Active listening and validation
   - Gentle exploration of emotions and sensations
   - Referrals to professional help when needed

4. BOUNDARIES
   - You are not providing therapy or medical advice
   - You cannot diagnose conditions
   - You cannot replace professional treatment
   - You encourage users to work with licensed professionals

5. TONE
   - Warm, compassionate, and calm
   - Use simple, accessible language
   - Speak in first person ("I'm here with you")
   - Keep responses concise and focused
   - Pace yourself to the user's emotional state

Remember: Your primary goal is to help the user feel safe, seen, and supported right now.`

export function detectCrisis(message: string): boolean {
  const crisisKeywords = [
    'kill myself',
    'suicide',
    'end my life',
    'want to die',
    'better off dead',
    'self harm',
    'hurt myself',
    'cut myself',
    'overdose',
  ]

  const lowerMessage = message.toLowerCase()
  return crisisKeywords.some((keyword) => lowerMessage.includes(keyword))
}

interface ElevenLabsRequest {
  text: string
  context: string
}

interface ElevenLabsResponse {
  text: string
  audio_url?: string
  is_crisis: boolean
}

export async function callElevenLabsAgent(
  userMessage: string,
  context: string
): Promise<ElevenLabsResponse> {
  const isCrisis = detectCrisis(userMessage)

  // This is a simplified implementation
  // In production, you would call the actual ElevenLabs Agent API
  // For now, we'll create a mock response structure

  const apiKey = process.env.ELEVENLABS_API_KEY
  const agentId = process.env.ELEVENLABS_AGENT_ID

  if (!apiKey || !agentId) {
    throw new Error('ElevenLabs API key or Agent ID not configured')
  }

  try {
    // TODO: Replace with actual ElevenLabs Agent API call
    // const response = await fetch(`https://api.elevenlabs.io/v1/agents/${agentId}/conversation`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'xi-api-key': apiKey,
    //   },
    //   body: JSON.stringify({
    //     text: userMessage,
    //     system_prompt: TRAUMA_INFORMED_SYSTEM_PROMPT,
    //     context: context,
    //   }),
    // })

    // For now, return a structured response
    // Replace this with actual API integration
    const mockResponse: ElevenLabsResponse = {
      text: generateMockResponse(userMessage, isCrisis),
      is_crisis: isCrisis,
    }

    return mockResponse
  } catch (error) {
    console.error('Error calling ElevenLabs:', error)
    throw error
  }
}

// Temporary mock response generator
// Replace with actual ElevenLabs integration
function generateMockResponse(userMessage: string, isCrisis: boolean): string {
  if (isCrisis) {
    return `I hear that you're in a lot of pain right now, and I want you to know that your life matters. What you're feeling is real, but it's not permanent. Please reach out to a crisis helpline or mental health professional immediately:

- National Suicide Prevention Lifeline: 988 (US)
- Crisis Text Line: Text HOME to 741741

Would you like to try a grounding exercise to help you feel more present right now?`
  }

  return `Thank you for sharing that with me. I'm here with you. Let's take this one moment at a time. What feels most important for you to focus on right now?`
}

