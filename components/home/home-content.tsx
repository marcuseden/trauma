'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Navigation } from '@/components/layout/navigation'

export function HomeContent() {
  const router = useRouter()
  const [distressBefore, setDistressBefore] = useState(5)
  const [isStarting, setIsStarting] = useState(false)

  const handleStartSession = async () => {
    setIsStarting(true)
    try {
      const response = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ distress_before: distressBefore }),
      })

      const { session } = await response.json()
      router.push(`/session/${session.id}`)
    } catch (error) {
      console.error('Error starting session:', error)
      setIsStarting(false)
    }
  }

  const handleQuickCheckIn = () => {
    router.push('/check-in')
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation />
      
      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold text-stone-900">
            How are you feeling right now?
          </h1>
          <p className="text-stone-600">
            Take a moment to check in with yourself
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Start a Session</CardTitle>
            <CardDescription>
              Connect with your trauma-informed companion
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Distress Level</span>
                  <span className="font-medium text-stone-900">
                    {distressBefore}/10
                  </span>
                </div>
                <Slider
                  value={[distressBefore]}
                  onValueChange={(value) => setDistressBefore(value[0])}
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
            </div>

            <Button
              onClick={handleStartSession}
              disabled={isStarting}
              className="w-full"
              size="lg"
            >
              {isStarting ? 'Starting...' : 'Start Session'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Check-In</CardTitle>
            <CardDescription>
              Log how you're feeling without starting a full session
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleQuickCheckIn} variant="outline" className="w-full">
              Quick Check-In
            </Button>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="cursor-pointer hover:bg-stone-100 transition-colors" onClick={() => router.push('/exercises')}>
            <CardHeader>
              <CardTitle className="text-base">Exercises</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-stone-600">
                Grounding, breathing, and more
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:bg-stone-100 transition-colors" onClick={() => router.push('/history')}>
            <CardHeader>
              <CardTitle className="text-base">History</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-stone-600">
                View past sessions and check-ins
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

