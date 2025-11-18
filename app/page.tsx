import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { HomeContent } from '@/components/home/home-content'

export default async function HomePage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Check if user has completed onboarding
  const { data: profile } = await supabase
    .from('profiles')
    .select('goals')
    .eq('id', user.id)
    .single()

  if (!profile?.goals || profile.goals.length === 0) {
    redirect('/onboarding')
  }

  return <HomeContent />
}
