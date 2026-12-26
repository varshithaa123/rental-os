'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Loader2, ArrowRight } from 'lucide-react'
import { signIn } from '@/app/actions/auth'
import { BrandLogo } from '@/components/BrandLogo'
import { AuthShowcase } from '@/components/AuthShowcase'

export function LoginForm() {
  const searchParams = useSearchParams()
  const next = searchParams.get('next') || ''
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await signIn(new FormData(e.currentTarget))
    if (res?.error) {
      setError(res.error)
      setLoading(false)
    }
  }

  const signupHref = next ? `/signup?next=${encodeURIComponent(next)}` : '/signup'

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#FAFAFA]">
      <AuthShowcase
        heading="Welcome back to your rental workspace."
        subheading="Check rent status, resolve AI-triaged repairs, and access verified Tenant Passports from one calm dashboard."
      />

      <main className="flex flex-col justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-sm mx-auto space-y-7">
          <div className="lg:hidden">
            <Link href="/" className="inline-flex">
              <BrandLogo />
            </Link>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
              Sign in to Rental OS
            </h1>
            <p className="text-sm text-zinc-500">
              Enter your email and password to continue.
            </p>
          </div>

          <form onSubmit={onSubmit} className="surface-card p-6 space-y-4">
            <input type="hidden" name="next" value={next} />

            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-xs font-medium text-zinc-700">
                Email address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="text-xs font-medium text-zinc-700">
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] transition hover:bg-zinc-800 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign in</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-zinc-500">
            Don&apos;t have an account?{' '}
            <Link href={signupHref} className="font-semibold text-zinc-950 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
