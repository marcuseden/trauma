import { SignupForm } from '@/components/auth/signup-form'
import Link from 'next/link'

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-stone-900">Create Account</h1>
          <p className="mt-2 text-stone-600">
            Begin your journey with Trauma Companion
          </p>
        </div>
        
        <SignupForm />
        
        <p className="text-center text-sm text-stone-600">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-stone-900 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

