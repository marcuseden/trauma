'use client'

import { format } from 'date-fns'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigation } from '@/components/layout/navigation'

interface Session {
  id: string
  started_at: string
  ended_at: string | null
  summary: string | null
  distress_before: number | null
  distress_after: number | null
  is_crisis: boolean
}

interface CheckIn {
  id: string
  mood_score: number
  emotions: string[] | null
  notes: string | null
  created_at: string
}

interface HistoryContentProps {
  sessions: Session[]
  checkIns: CheckIn[]
}

export function HistoryContent({ sessions, checkIns }: HistoryContentProps) {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900 mb-2">Your History</h1>
          <p className="text-stone-600">
            Track your progress and review past sessions
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-stone-900 mb-4">Recent Sessions</h2>
            {sessions.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center text-stone-600">
                  No sessions yet. Start your first session from the home page.
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {sessions.map((session) => (
                  <Card key={session.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base">
                            {format(new Date(session.started_at), 'PPP')}
                          </CardTitle>
                          <CardDescription>
                            {format(new Date(session.started_at), 'p')}
                            {session.ended_at && ` - ${format(new Date(session.ended_at), 'p')}`}
                          </CardDescription>
                        </div>
                        {session.is_crisis && (
                          <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                            Crisis
                          </span>
                        )}
                      </div>
                    </CardHeader>
                    {(session.summary || session.distress_before !== null || session.distress_after !== null) && (
                      <CardContent className="space-y-2">
                        {session.summary && (
                          <p className="text-sm text-stone-700">{session.summary}</p>
                        )}
                        {(session.distress_before !== null || session.distress_after !== null) && (
                          <div className="flex gap-4 text-sm">
                            {session.distress_before !== null && (
                              <div>
                                <span className="text-stone-600">Before: </span>
                                <span className="font-medium">{session.distress_before}/10</span>
                              </div>
                            )}
                            {session.distress_after !== null && (
                              <div>
                                <span className="text-stone-600">After: </span>
                                <span className="font-medium">{session.distress_after}/10</span>
                              </div>
                            )}
                          </div>
                        )}
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-stone-900 mb-4">Recent Check-Ins</h2>
            {checkIns.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center text-stone-600">
                  No check-ins yet. Try a quick check-in from the home page.
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {checkIns.map((checkIn) => (
                  <Card key={checkIn.id}>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle className="text-base">
                            Mood: {checkIn.mood_score}/10
                          </CardTitle>
                          <CardDescription>
                            {format(new Date(checkIn.created_at), 'PPp')}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    {(checkIn.emotions || checkIn.notes) && (
                      <CardContent className="space-y-2">
                        {checkIn.emotions && checkIn.emotions.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {checkIn.emotions.map((emotion, i) => (
                              <span
                                key={i}
                                className="text-xs bg-stone-100 text-stone-700 px-2 py-1 rounded"
                              >
                                {emotion}
                              </span>
                            ))}
                          </div>
                        )}
                        {checkIn.notes && (
                          <p className="text-sm text-stone-700">{checkIn.notes}</p>
                        )}
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

