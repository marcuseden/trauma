import { LoginForm } from '@/components/auth/login-form'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-stone-900">Welcome Back</h1>
          <p className="mt-2 text-stone-600">
            Sign in to continue your journey
          </p>
        </div>
        
        <LoginForm />
        
        <p className="text-center text-sm text-stone-600">
          Don't have an account?{' '}
          <Link href="/signup" className="font-medium text-stone-900 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}

