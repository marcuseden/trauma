import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { HistoryContent } from '@/components/history/history-content'

export default async function HistoryPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get sessions
  const { data: sessions } = await supabase
    .from('sessions')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(20)

  // Get check-ins from last 30 days
  const dateFrom = new Date()
  dateFrom.setDate(dateFrom.getDate() - 30)

  const { data: checkIns } = await supabase
    .from('check_ins')
    .select('*')
    .eq('user_id', user.id)
    .gte('created_at', dateFrom.toISOString())
    .order('created_at', { ascending: false })

  return <HistoryContent sessions={sessions || []} checkIns={checkIns || []} />
}

