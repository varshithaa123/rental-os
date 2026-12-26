'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Loader2, Building2, Home, Check, ArrowRight } from 'lucide-react'
import { signUp } from '@/app/actions/auth'
import { BrandLogo } from '@/components/BrandLogo'
import { AuthShowcase } from '@/components/AuthShowcase'

export function SignupForm() {
  const searchParams = useSearchParams()
  const next = searchParams.get('next') || ''
  const defaultRole: 'landlord' | 'tenant' = next.startsWith('/join/') ? 'tenant' : 'landlord'
  const [role, setRole] = useState<'landlord' | 'tenant'>(defaultRole)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')
    const res = await signUp(new FormData(e.currentTarget))
    if (res?.error) {
      setError(res.error)
      setLoading(false)
    } else if (res?.message) {
      setMessage(res.message)
      setLoading(false)
    }
  }

  const loginHref = next ? `/login?next=${encodeURIComponent(next)}` : '/login'

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#FAFAFA]">
      <AuthShowcase
        heading="Launch your Rental OS account in seconds."
        subheading="Whether you manage a portfolio or want to build a verified Tenant Passport, everything stays organized from day one."
      />

      <main className="flex flex-col justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md mx-auto space-y-7">
          <div className="lg:hidden">
            <Link href="/" className="inline-flex">
              <BrandLogo />
            </Link>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
              Create your account
            </h1>
            <p className="text-sm text-zinc-500">
              {next.startsWith('/join/')
                ? 'Finish signing up to accept your unit invite.'
                : 'Choose how you plan to use Rental OS.'}
            </p>
          </div>

          <form onSubmit={onSubmit} className="surface-card p-6 space-y-5">
            <input type="hidden" name="next" value={next} />

            {/* Styled Role Selector Cards */}
            <fieldset className="space-y-2">
              <legend className="text-xs font-medium text-zinc-700">I am signing up as a</legend>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    value: 'landlord' as const,
                    title: 'Landlord',
                    desc: 'Manage units & rent',
                    icon: <Building2 className="h-4 w-4" />,
                  },
                  {
                    value: 'tenant' as const,
                    title: 'Tenant',
                    desc: 'Pay rent & build score',
                    icon: <Home className="h-4 w-4" />,
                  },
                ].map((option) => {
                  const selected = role === option.value
                  return (
                    <label
                      key={option.value}
                      className={`relative flex flex-col gap-2 rounded-xl border p-3.5 cursor-pointer transition-all duration-150 ${
                        selected
                          ? 'border-zinc-950 bg-zinc-950/[0.025] ring-2 ring-zinc-950/10'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={option.value}
                        checked={selected}
                        onChange={() => setRole(option.value)}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between">
                        <span
                          className={`h-8 w-8 rounded-lg flex items-center justify-center transition ${
                            selected ? 'bg-zinc-950 text-white' : 'bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          {option.icon}
                        </span>
                        <span
                          className={`h-4 w-4 rounded-full border flex items-center justify-center transition ${
                            selected
                              ? 'border-zinc-950 bg-zinc-950 text-white'
                              : 'border-zinc-300 bg-white'
                          }`}
                        >
                          {selected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-zinc-950">{option.title}</p>
                        <p className="text-[11px] text-zinc-500">{option.desc}</p>
                      </div>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="space-y-3.5">
              <div className="space-y-1.5">
                <label htmlFor="signup-name" className="text-xs font-medium text-zinc-700">
                  Full Name
                </label>
                <input
                  id="signup-name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="signup-email" className="text-xs font-medium text-zinc-700">
                  Email address
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="signup-password" className="text-xs font-medium text-zinc-700">
                  Password
                </label>
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  placeholder="Min. 6 characters"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
                {message}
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
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create account</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-zinc-500">
            Already have an account?{' '}
            <Link href={loginHref} className="font-semibold text-zinc-950 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
