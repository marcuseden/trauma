'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

const GOAL_OPTIONS = [
  { id: 'sleep', label: 'Improve sleep quality' },
  { id: 'anxiety', label: 'Manage anxiety' },
  { id: 'triggers', label: 'Understand and manage triggers' },
  { id: 'grounding', label: 'Learn grounding techniques' },
  { id: 'self_compassion', label: 'Build self-compassion' },
  { id: 'emotional_regulation', label: 'Improve emotional regulation' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Step 1: Consent
  const [consentEducational, setConsentEducational] = useState(false)
  const [consentData, setConsentData] = useState(false)

  // Step 2: Therapist
  const [hasTherapist, setHasTherapist] = useState<boolean | null>(null)

  // Step 3: Goals
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])

  const handleGoalToggle = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId)
        ? prev.filter((g) => g !== goalId)
        : [...prev, goalId]
    )
  }

  const handleComplete = async () => {
    setLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        setError('Not authenticated')
        return
      }

      const { error: updateError } = await supabase
        .from('profiles')
        .update({
          has_therapist: hasTherapist,
          goals: selectedGoals,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)

      if (updateError) {
        setError(updateError.message)
        return
      }

      router.push('/')
      router.refresh()
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4 py-12">
      <div className="w-full max-w-2xl">
        {error && (
          <div className="mb-4 p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md">
            {error}
          </div>
        )}

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Welcome to Trauma Companion</CardTitle>
              <CardDescription>
                Before we begin, please read and acknowledge the following
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-stone-100 rounded-md space-y-3 text-sm">
                <p className="font-medium text-stone-900">
                  Important Information
                </p>
                <p className="text-stone-700">
                  Trauma Companion is an educational and supportive tool. It is
                  <strong> not a replacement for therapy</strong> or professional
                  mental health care. If you're experiencing a crisis, please
                  contact emergency services or a crisis helpline immediately.
                </p>
                <p className="text-stone-700">
                  This app uses AI to provide trauma-informed support, including
                  grounding techniques, psychoeducation, and conversational
                  support. All conversations are private and stored securely.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="consent-educational"
                    checked={consentEducational}
                    onCheckedChange={(checked) =>
                      setConsentEducational(checked as boolean)
                    }
                  />
                  <Label
                    htmlFor="consent-educational"
                    className="text-sm leading-relaxed cursor-pointer"
                  >
                    I understand that Trauma Companion is an educational and
                    supportive tool, not a replacement for professional therapy or
                    medical care.
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="consent-data"
                    checked={consentData}
                    onCheckedChange={(checked) =>
                      setConsentData(checked as boolean)
                    }
                  />
                  <Label
                    htmlFor="consent-data"
                    className="text-sm leading-relaxed cursor-pointer"
                  >
                    I consent to storing my session summaries, check-ins, and
                    usage data securely to personalize my experience. Detailed
                    trauma content is not stored in plain text.
                  </Label>
                </div>
              </div>

              <Button
                onClick={() => setStep(2)}
                disabled={!consentEducational || !consentData}
                className="w-full"
              >
                Continue
              </Button>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Your Support Network</CardTitle>
              <CardDescription>
                This helps us tailor the experience to your needs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base">
                  Do you currently have a therapist or mental health professional?
                </Label>
                <div className="space-y-2">
                  <Button
                    variant={hasTherapist === true ? 'default' : 'outline'}
                    onClick={() => setHasTherapist(true)}
                    className="w-full"
                  >
                    Yes, I have a therapist
                  </Button>
                  <Button
                    variant={hasTherapist === false ? 'default' : 'outline'}
                    onClick={() => setHasTherapist(false)}
                    className="w-full"
                  >
                    No, I don't have a therapist
                  </Button>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  disabled={hasTherapist === null}
                  className="flex-1"
                >
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Your Goals</CardTitle>
              <CardDescription>
                Select what you'd like to work on (you can change this later)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {GOAL_OPTIONS.map((goal) => (
                  <div
                    key={goal.id}
                    className="flex items-center space-x-3 p-3 rounded-md hover:bg-stone-50 cursor-pointer"
                    onClick={() => handleGoalToggle(goal.id)}
                  >
                    <Checkbox
                      id={goal.id}
                      checked={selectedGoals.includes(goal.id)}
                      onCheckedChange={() => handleGoalToggle(goal.id)}
                    />
                    <Label htmlFor={goal.id} className="cursor-pointer flex-1">
                      {goal.label}
                    </Label>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                  Back
                </Button>
                <Button
                  onClick={handleComplete}
                  disabled={loading || selectedGoals.length === 0}
                  className="flex-1"
                >
                  {loading ? 'Completing...' : 'Complete Setup'}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mt-6 flex justify-center space-x-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === step ? 'bg-stone-900' : 'bg-stone-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

