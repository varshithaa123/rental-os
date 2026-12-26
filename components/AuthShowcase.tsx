import Link from 'next/link'
import { ShieldCheck, Sparkles, CheckCircle2, Wrench } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'

export function AuthShowcase({
  heading = 'Modern property operations, built for clarity.',
  subheading = 'Track rent, triage repairs with AI, compare move-in photos, and reward reliable tenants with a portable Passport.',
}: {
  heading?: string
  subheading?: string
}) {
  return (
    <aside className="hidden lg:flex relative flex-col justify-between overflow-hidden bg-zinc-950 text-white p-10 xl:p-12">
      {/* Background grid + ambient light */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-20 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl"
      />

      {/* Top Logo */}
      <div className="relative z-10">
        <Link href="/" className="inline-flex">
          <BrandLogo inverted />
        </Link>
      </div>

      {/* Center Showcase */}
      <div className="relative z-10 space-y-8 my-auto py-8 max-w-md">
        <div className="space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight leading-tight text-white">
            {heading}
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">{subheading}</p>
        </div>

        {/* Floating mini product cards */}
        <div className="space-y-3">
          {/* Mini Passport card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Tenant Passport
              </span>
              <span className="rounded-full border border-amber-400/30 bg-amber-400/15 px-2 py-0.5 text-[10px] font-medium text-amber-200">
                Gold Tier
              </span>
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <p className="text-xs text-zinc-400">Aarav Mehta · Flat 4B</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">12 consecutive on-time payments</p>
              </div>
              <p className="text-2xl font-semibold tracking-tight tabular-nums text-white">84</p>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
            </div>
          </div>

          {/* Mini AI Triage snippet */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-4 flex items-start gap-3">
            <span className="h-8 w-8 rounded-lg bg-amber-400/15 text-amber-300 flex items-center justify-center shrink-0">
              <Wrench className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-white truncate">Kitchen sink pipe leak</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-medium text-red-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                  High
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 flex items-start gap-1.5">
                <Sparkles className="h-3 w-3 text-amber-300 shrink-0 mt-0.5" />
                <span>Plumbing · Shut off the under-sink valve and dispatch a plumber within 4 hours.</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust Row */}
      <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          Zero spreadsheets
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          Vision AI triage
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          Portable scores
        </span>
      </div>
    </aside>
  )
}
