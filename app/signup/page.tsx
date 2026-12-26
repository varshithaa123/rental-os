import { Suspense } from 'react'
import { SignupForm } from '@/components/SignupForm'

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] text-sm text-zinc-500">
          Loading...
        </div>
      }
    >
      <SignupForm />
    </Suspense>
  )
}
