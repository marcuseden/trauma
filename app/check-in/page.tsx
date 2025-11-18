'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Navigation } from '@/components/layout/navigation'

const EMOTION_OPTIONS = [
  'anxious',
  'calm',
  'angry',
  'sad',
  'happy',
  'tired',
  'energized',
  'overwhelmed',
  'hopeful',
  'numb',
  'grateful',
  'lonely',
]

export default function CheckInPage() {
  const router = useRouter()
  const [moodScore, setMoodScore] = useState(5)
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions((prev) =>
      prev.includes(emotion)
        ? prev.filter((e) => e !== emotion)
        : [...prev, emotion]
    )
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      await fetch('/api/check-ins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mood_score: moodScore,
          emotions: selectedEmotions,
          notes: notes.trim() || null,
        }),
      })

      router.push('/')
    } catch (error) {
      console.error('Error submitting check-in:', error)
      alert('Failed to submit check-in. Please try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation />
      
      <main className="max-w-2xl mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Quick Check-In</CardTitle>
            <CardDescription>
              Take a moment to notice how you're feeling
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Mood Score</span>
                  <span className="font-medium text-stone-900">
                    {moodScore}/10
                  </span>
                </div>
                <Slider
                  value={[moodScore]}
                  onValueChange={(value) => setMoodScore(value[0])}
                  min={0}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Very Low</span>
                  <span>Very High</span>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-sm text-stone-600">
                  What emotions are present? (optional)
                </Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {EMOTION_OPTIONS.map((emotion) => (
                    <div
                      key={emotion}
                      className="flex items-center space-x-2 p-2 rounded hover:bg-stone-50 cursor-pointer"
                      onClick={() => toggleEmotion(emotion)}
                    >
                      <Checkbox
                        id={emotion}
                        checked={selectedEmotions.includes(emotion)}
                        onCheckedChange={() => toggleEmotion(emotion)}
                      />
                      <Label
                        htmlFor={emotion}
                        className="cursor-pointer capitalize flex-1"
                      >
                        {emotion}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes" className="text-sm text-stone-600">
                  Notes (optional)
                </Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anything you'd like to remember about how you're feeling..."
                  rows={4}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => router.push('/')}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? 'Saving...' : 'Save Check-In'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

