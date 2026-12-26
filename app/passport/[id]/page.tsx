import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Award,
  Sparkles,
  Lock,
} from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'
import { PassportCard } from '@/components/PassportCard'
import type { PassportEvent } from '@/lib/types'

export default async function PassportPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, name, role')
    .eq('id', id)
    .maybeSingle()

  if (!profile || profile.role !== 'tenant') notFound()

  const { data: rawEvents } = await supabase
    .from('passport_events')
    .select('*')
    .eq('tenant_id', id)
    .order('created_at', { ascending: false })

  const events = (rawEvents || []) as PassportEvent[]
  const score = events.reduce((sum, e) => sum + Number(e.weight || 0), 0)
  const onTimeCount = events.filter((e) => Number(e.weight || 0) > 0).length
  const tier = score >= 50 ? 'Gold' : score >= 20 ? 'Silver' : 'Starter'

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] text-zinc-950 overflow-hidden">
      {/* Subtle verification grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid-subtle [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[600px] rounded-full bg-emerald-200/25 blur-3xl"
      />

      {/* Minimal Header */}
      <header className="relative z-10 max-w-2xl mx-auto px-5 sm:px-6 pt-8 pb-6 flex items-center justify-between gap-4">
        <Link href="/">
          <BrandLogo size="sm" />
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Record
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto px-5 sm:px-6 pb-16 space-y-6">
        {/* Standout Dark Metallic Passport Card */}
        <PassportCard
          name={profile.name}
          memberId={profile.id}
          score={score}
          tier={tier}
          variant="public"
          positiveEvents={onTimeCount}
        />

        {/* Trust & Stats Bar */}
        <section className="grid grid-cols-3 gap-3">
          <div className="surface-card p-4 text-center space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Passport Score
            </p>
            <p className="text-2xl font-semibold tabular-nums tracking-tight text-zinc-950">
              {score}
            </p>
          </div>
          <div className="surface-card p-4 text-center space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Tier Level
            </p>
            <p className="text-2xl font-semibold tracking-tight text-zinc-950 inline-flex items-center justify-center gap-1.5">
              <Award className="h-4 w-4 text-amber-500" />
              {tier}
            </p>
          </div>
          <div className="surface-card p-4 text-center space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Positive Events
            </p>
            <p className="text-2xl font-semibold tabular-nums tracking-tight text-zinc-950">
              {onTimeCount}
            </p>
          </div>
        </section>

        {/* Verified Rental History Timeline */}
        <section className="surface-card p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-zinc-950">Verified Rental History</h2>
              <p className="text-xs text-zinc-500">
                Recorded events contributing to this tenant&apos;s reputation score.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 tabular-nums">
              {events.length} {events.length === 1 ? 'record' : 'records'}
            </span>
          </div>

          {!events.length ? (
            <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/60 p-8 text-center space-y-1.5">
              <Sparkles className="h-5 w-5 text-zinc-400 mx-auto" />
              <p className="text-sm font-medium text-zinc-700">No recorded events yet</p>
              <p className="text-xs text-zinc-500">
                On-time rent payments will automatically appear here as verified entries.
              </p>
            </div>
          ) : (
            <div className="relative pl-6 space-y-3">
              <div
                aria-hidden="true"
                className="absolute left-[9px] top-3 bottom-3 w-px bg-zinc-200"
              />

              {events.map((e) => {
                const label =
                  e.reason ||
                  (e.event_type ? e.event_type.replaceAll('_', ' ') : 'Rental event')
                const weight = Number(e.weight || 0)
                const positive = weight >= 0

                return (
                  <div
                    key={e.id}
                    className="relative flex items-center justify-between gap-4 rounded-xl border border-zinc-200/80 bg-[#FAFAFA]/70 px-4 py-3"
                  >
                    <span
                      className={`absolute -left-6 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-white shadow-xs inline-flex items-center justify-center ${
                        positive ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                      }`}
                    >
                      {positive ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <AlertCircle className="h-3 w-3" />
                      )}
                    </span>

                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-medium text-zinc-900 truncate">{label}</p>
                      {e.created_at && (
                        <p className="text-[11px] text-zinc-500 tabular-nums">
                          {new Date(e.created_at).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                      )}
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums whitespace-nowrap ${
                        positive
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-red-50 text-red-700 border-red-200'
                      }`}
                    >
                      {positive ? `+${weight}` : weight} pts
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* Trust Footer */}
        <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3 w-3" />
            Issued by Rental OS
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3 w-3 text-emerald-500" />
            Read-only public credential
          </span>
        </footer>
      </main>
    </div>
  )
}
