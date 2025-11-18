import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import {
  getUserContext,
  buildContextString,
  callElevenLabsAgent,
} from '@/lib/elevenlabs'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { session_id, message } = body

    if (!session_id || !message) {
      return NextResponse.json(
        { error: 'session_id and message are required' },
        { status: 400 }
      )
    }

    // Verify session belongs to user
    const { data: session } = await supabase
      .from('sessions')
      .select('user_id')
      .eq('id', session_id)
      .single()

    if (!session || session.user_id !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Save user message
    await supabase.from('messages').insert({
      session_id,
      sender: 'user',
      content: message,
    })

    // Get user context
    const userContext = await getUserContext(user.id)
    const contextString = buildContextString(userContext)

    // Call ElevenLabs Agent
    const agentResponse = await callElevenLabsAgent(message, contextString)

    // Save agent message
    await supabase.from('messages').insert({
      session_id,
      sender: 'agent',
      content: agentResponse.text,
    })

    // Update session if crisis detected
    if (agentResponse.is_crisis) {
      await supabase
        .from('sessions')
        .update({ is_crisis: true })
        .eq('id', session_id)
    }

    return NextResponse.json({
      response: agentResponse.text,
      audio_url: agentResponse.audio_url,
      is_crisis: agentResponse.is_crisis,
    })
  } catch (error) {
    console.error('Error in agent chat:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

