import Link from 'next/link'
import { ShieldCheck, ExternalLink, Award, CheckCircle2 } from 'lucide-react'

export function PassportCard({
  name,
  score,
  tier,
  shareHref,
  memberId,
  variant = 'dashboard',
  positiveEvents,
}: {
  name?: string | null
  score: number
  tier: string
  shareHref?: string
  memberId?: string
  variant?: 'dashboard' | 'public'
  positiveEvents?: number
}) {
  const nextTierName = tier === 'Starter' ? 'Silver' : tier === 'Silver' ? 'Gold' : null
  const nextTierTarget = tier === 'Starter' ? 20 : tier === 'Silver' ? 50 : 50
  const currentTierFloor = tier === 'Starter' ? 0 : tier === 'Silver' ? 20 : 50
  const rawProgress =
    nextTierName === null
      ? 100
      : Math.max(0, Math.min(100, ((score - currentTierFloor) / (nextTierTarget - currentTierFloor)) * 100))
  const pointsLeft = nextTierName === null ? 0 : Math.max(0, nextTierTarget - score)

  const tierStyle =
    tier === 'Gold'
      ? 'border-amber-400/30 bg-amber-400/15 text-amber-200'
      : tier === 'Silver'
      ? 'border-slate-300/30 bg-slate-200/15 text-slate-200'
      : 'border-white/15 bg-white/10 text-zinc-200'

  const barStyle =
    tier === 'Gold'
      ? 'from-amber-400 via-yellow-300 to-emerald-400'
      : tier === 'Silver'
      ? 'from-slate-300 to-emerald-400'
      : 'from-emerald-400 to-teal-300'

  return (
    <div className="passport-metallic relative overflow-hidden rounded-2xl p-6 sm:p-7 text-white ring-1 ring-white/10 shadow-[0_18px_45px_-20px_rgba(9,9,11,0.55)] flex flex-col justify-between gap-6">
      {/* Subtle sheen highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/[0.04] blur-2xl"
      />

      {/* Header row */}
      <div className="relative flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/15 ring-1 ring-emerald-400/30">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
          </span>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400 leading-none">
              Tenant Passport
            </p>
            <p className="text-[10px] text-zinc-500 mt-1 leading-none">
              {variant === 'public' ? 'Verified Credential' : 'Portable Reputation'}
            </p>
          </div>
        </div>

        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${tierStyle}`}>
          <Award className="h-3 w-3" />
          {tier} Tier
        </span>
      </div>

      {/* Main identity + score */}
      <div className="relative flex items-end justify-between gap-4">
        <div className="min-w-0 space-y-1">
          {name && (
            <>
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">Holder</p>
              <p className={`${variant === 'public' ? 'text-2xl sm:text-3xl' : 'text-lg'} font-semibold tracking-tight truncate`}>
                {name}
              </p>
            </>
          )}
          {!name && (
            <>
              <p className="text-xs text-zinc-400">Verified Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight tabular-nums leading-none">
                  {score}
                </span>
                <span className="text-xs font-medium text-zinc-500">pts</span>
              </div>
            </>
          )}
          {memberId && (
            <p className="font-mono text-[11px] text-zinc-500 pt-1">
              ID · {memberId.slice(0, 8).toUpperCase()}
            </p>
          )}
        </div>

        {name && (
          <div className="text-right shrink-0">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Score</p>
            <p className="text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums leading-none mt-1">
              {score}
            </p>
          </div>
        )}
      </div>

      {/* Progress toward next tier */}
      <div className="relative space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-400">
            {nextTierName ? (
              <>
                Progress to <span className="font-medium text-zinc-200">{nextTierName}</span>
              </>
            ) : (
              <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Highest tier unlocked
              </span>
            )}
          </span>
          <span className="tabular-nums font-medium text-zinc-300">
            {nextTierName ? `${pointsLeft} pts left` : `${score} pts`}
          </span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${barStyle} transition-all duration-500`}
            style={{ width: `${Math.max(rawProgress, score > 0 ? 6 : 0)}%` }}
          />
        </div>
      </div>

      {/* Footer / CTA */}
      {shareHref ? (
        <Link
          href={shareHref}
          target="_blank"
          className="relative inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-100 active:scale-[0.99]"
        >
          <span>Share Public Passport</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <div className="relative flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Verified on Rental OS Network
          </span>
          {typeof positiveEvents === 'number' && (
            <span className="tabular-nums text-zinc-300">
              {positiveEvents} positive {positiveEvents === 1 ? 'event' : 'events'}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
