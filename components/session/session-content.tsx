'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'

interface Message {
  id: string
  sender: 'user' | 'agent'
  content: string
  created_at: string
}

interface SessionContentProps {
  sessionId: string
  initialMessages: Message[]
}

export function SessionContent({ sessionId, initialMessages }: SessionContentProps) {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [distressAfter, setDistressAfter] = useState(5)
  const [showEndSession, setShowEndSession] = useState(false)
  const [isEnding, setIsEnding] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = inputMessage.trim()
    setInputMessage('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          message: userMessage,
        }),
      })

      const data = await response.json()

      // Fetch updated messages
      const messagesResponse = await fetch(`/api/messages?session_id=${sessionId}`)
      const { messages: updatedMessages } = await messagesResponse.json()
      setMessages(updatedMessages)

      // Show crisis alert if needed
      if (data.is_crisis) {
        alert(
          'If you are in crisis, please reach out to a mental health professional or crisis service immediately:\n\n' +
          '- National Suicide Prevention Lifeline: 988 (US)\n' +
          '- Crisis Text Line: Text HOME to 741741'
        )
      }
    } catch (error) {
      console.error('Error sending message:', error)
      alert('Failed to send message. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEndSession = async () => {
    setIsEnding(true)
    try {
      // Generate a simple summary
      const summary = messages.length > 0
        ? `Session with ${messages.length} messages`
        : 'Brief session'

      await fetch(`/api/sessions/${sessionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          summary,
          distress_after: distressAfter,
        }),
      })

      router.push('/')
    } catch (error) {
      console.error('Error ending session:', error)
      setIsEnding(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <div className="bg-white border-b border-stone-200 px-4 py-3">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <h1 className="text-lg font-semibold text-stone-900">Session</h1>
          <Button
            variant="outline"
            onClick={() => setShowEndSession(true)}
            size="sm"
          >
            End Session
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
          {messages.length === 0 && (
            <Card className="p-6 text-center">
              <p className="text-stone-600">
                Welcome. I'm here to support you. What would you like to talk about?
              </p>
            </Card>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <Card
                className={`max-w-[80%] ${
                  message.sender === 'user'
                    ? 'bg-stone-900 text-white'
                    : 'bg-white'
                }`}
              >
                <div className="p-4">
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </Card>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {!showEndSession && (
        <div className="bg-white border-t border-stone-200 px-4 py-4">
          <div className="max-w-3xl mx-auto flex gap-2">
            <Textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              className="resize-none"
              rows={2}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage()
                }
              }}
              disabled={isLoading}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="self-end"
            >
              {isLoading ? 'Sending...' : 'Send'}
            </Button>
          </div>
        </div>
      )}

      {showEndSession && (
        <div className="bg-white border-t border-stone-200 px-4 py-6">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-lg font-semibold text-stone-900">End Session</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">How do you feel now?</span>
                <span className="font-medium text-stone-900">
                  {distressAfter}/10
                </span>
              </div>
              <Slider
                value={[distressAfter]}
                onValueChange={(value) => setDistressAfter(value[0])}
                min={0}
                max={10}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-stone-500">
                <span>Calm</span>
                <span>Very Distressed</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setShowEndSession(false)}
                className="flex-1"
              >
                Continue Session
              </Button>
              <Button
                onClick={handleEndSession}
                disabled={isEnding}
                className="flex-1"
              >
                {isEnding ? 'Ending...' : 'End Session'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

