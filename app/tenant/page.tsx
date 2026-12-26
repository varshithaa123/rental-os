import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import {
  LogOut,
  Wallet,
  Wrench,
  FileSearch,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertCircle,
  AlertTriangle,
  Mail,
  Home,
} from 'lucide-react'
import { signOut } from '@/app/actions/auth'
import { markPaymentPaid } from '@/app/actions/payments'
import { createTicket } from '@/app/actions/maintenance'
import { BrandLogo } from '@/components/BrandLogo'
import { SubmitButton } from '@/components/SubmitButton'
import { PassportCard } from '@/components/PassportCard'
import { FileDropzone } from '@/components/FileDropzone'
import { PhotoThumbnail } from '@/components/PhotoThumbnail'
import { getTodayISO } from '@/lib/utils'
import type { TenantUnit } from '@/lib/types'

export default async function TenantPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?next=/tenant')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  const role = profile?.role ?? user.user_metadata?.role
  if (role === 'landlord') redirect('/landlord')

  const { data: unitRows } = await supabase
    .from('units')
    .select(
      '*, landlord:landlord_id(name, email), payments(id, amount, due_date, paid_at), maintenance_tickets(id, description, category, urgency, ai_advice, status, photo_url, created_at), leases(id, ai_summary, red_flags, created_at)'
    )
    .eq('tenant_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)

  const unit = (unitRows?.[0] ?? null) as TenantUnit | null

  const { data: events } = await supabase
    .from('passport_events')
    .select('weight')
    .eq('tenant_id', user.id)

  const score = (events || []).reduce((sum, e) => sum + Number(e.weight || 0), 0)
  const tier = score >= 50 ? 'Gold' : score >= 20 ? 'Silver' : 'Starter'
  const today = getTodayISO()
  const payments = [...(unit?.payments || [])].sort((a, b) =>
    b.due_date.localeCompare(a.due_date)
  )
  const tickets = [...(unit?.maintenance_tickets || [])].sort((a, b) =>
    (b.created_at || '').localeCompare(a.created_at || '')
  )
  const leases = [...(unit?.leases || [])].sort((a, b) =>
    (b.created_at || '').localeCompare(a.created_at || '')
  )

  const displayName =
    typeof user.user_metadata?.name === 'string' && user.user_metadata.name.trim()
      ? user.user_metadata.name.trim().split(' ')[0]
      : null

  const nextDue = payments.find((p) => !p.paid_at)

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-950">
      {/* Sticky Glassmorphic Navbar */}
      <nav className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/75 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="shrink-0">
              <BrandLogo />
            </Link>
            <span className="hidden sm:inline-block h-4 w-px bg-zinc-200" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Tenant Portal
            </span>
          </div>

          <form action={signOut}>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-1.5 text-xs font-medium text-zinc-600 hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-950 transition">
              <LogOut className="h-3.5 w-3.5" />
              <span>Log out</span>
            </button>
          </form>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-8">
        {!unit ? (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-stretch">
            <div className="surface-card md:col-span-3 p-8 sm:p-10 flex flex-col items-center justify-center text-center space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-zinc-100 text-zinc-600 flex items-center justify-center">
                <Home className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h1 className="text-lg font-semibold tracking-tight text-zinc-950">
                  Not linked to a unit yet
                </h1>
                <p className="text-sm text-zinc-500 max-w-sm">
                  Ask your landlord for your unit&apos;s invite link to activate rent tracking and maintenance requests.
                </p>
              </div>
            </div>

            <div className="md:col-span-2">
              <PassportCard score={score} tier={tier} shareHref={`/passport/${user.id}`} />
            </div>
          </div>
        ) : (
          <>
            {/* Greeting Header */}
            <header className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-500">
                Resident Home
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                {displayName ? `Hi, ${displayName}` : unit.label}
              </h1>
              <p className="text-sm text-zinc-500">
                Manage your rent payments, view lease insights, and submit AI-triaged repairs.
              </p>
            </header>

            {/* Top Row: Residence Card + Dark Metallic Passport Card */}
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-5">
              <div className="surface-card lg:col-span-3 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Active Residence
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 pt-1">
                      {unit.label}
                    </h2>
                    {unit.landlord && (
                      <p className="text-xs text-zinc-500 flex flex-wrap items-center gap-1.5">
                        <span>Managed by</span>
                        <strong className="text-zinc-900 font-medium">{unit.landlord.name}</strong>
                        <span className="inline-flex items-center gap-1 text-zinc-400">
                          · <Mail className="h-3 w-3" /> {unit.landlord.email}
                        </span>
                      </p>
                    )}
                  </div>

                  {nextDue && (
                    <div
                      className={`rounded-xl border px-3.5 py-2 text-right shrink-0 ${
                        nextDue.due_date < today
                          ? 'border-red-200 bg-red-50'
                          : 'border-amber-200 bg-amber-50'
                      }`}
                    >
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-wider ${
                          nextDue.due_date < today ? 'text-red-700' : 'text-amber-700'
                        }`}
                      >
                        {nextDue.due_date < today ? 'Overdue' : 'Next Due'}
                      </p>
                      <p className="text-sm font-semibold tabular-nums text-zinc-950">
                        {nextDue.due_date}
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 pt-5 border-t border-zinc-100">
                  <div className="rounded-xl bg-zinc-50/80 border border-zinc-200/70 p-4 space-y-1">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      Monthly Rent
                    </p>
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                      ₹{Number(unit.rent).toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-zinc-50/80 border border-zinc-200/70 p-4 space-y-1">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      Security Deposit
                    </p>
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                      ₹{Number(unit.deposit || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <PassportCard score={score} tier={tier} shareHref={`/passport/${user.id}`} />
              </div>
            </section>

            {/* Rent Payments Timeline */}
            <section className="surface-card p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-8 w-8 rounded-lg bg-zinc-100 text-zinc-800 inline-flex items-center justify-center">
                    <Wallet className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-zinc-950">Rent Payments</h2>
                    <p className="text-xs text-zinc-500">
                      On-time payments boost your Tenant Passport by <span className="font-medium text-emerald-700 tabular-nums">+10 pts</span>.
                    </p>
                  </div>
                </div>
              </div>

              {payments.length === 0 ? (
                <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 p-6 text-center text-xs text-zinc-500">
                  No rent payments due yet.
                </div>
              ) : (
                <div className="relative pl-6 space-y-3">
                  {/* Vertical timeline track */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[11px] top-3 bottom-3 w-px bg-zinc-200"
                  />

                  {payments.map((p) => {
                    const late = !p.paid_at && p.due_date < today
                    return (
                      <div key={p.id} className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-[#FAFAFA]/70 px-4 py-3.5 transition hover:border-zinc-300 hover:bg-white">
                        {/* Timeline dot node */}
                        <span
                          className={`absolute -left-6 top-5 sm:top-1/2 sm:-translate-y-1/2 h-5 w-5 rounded-full border-2 border-white shadow-xs inline-flex items-center justify-center ${
                            p.paid_at
                              ? 'bg-emerald-500 text-white'
                              : late
                              ? 'bg-red-500 text-white'
                              : 'bg-amber-400 text-white'
                          }`}
                        >
                          {p.paid_at ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : late ? (
                            <AlertCircle className="h-3 w-3" />
                          ) : (
                            <Clock className="h-3 w-3" />
                          )}
                        </span>

                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-base font-semibold tabular-nums text-zinc-950">
                              ₹{Number(p.amount).toLocaleString()}
                            </p>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                                p.paid_at
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : late
                                  ? 'bg-red-50 text-red-700 border-red-200'
                                  : 'bg-amber-50 text-amber-700 border-amber-200'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  p.paid_at
                                    ? 'bg-emerald-500'
                                    : late
                                    ? 'bg-red-500'
                                    : 'bg-amber-500'
                                }`}
                              />
                              {p.paid_at ? 'Paid' : late ? 'Late' : 'Pending'}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-500 tabular-nums">
                            Due {p.due_date}
                          </p>
                        </div>

                        {p.paid_at ? (
                          <span className="text-xs font-medium text-emerald-700 tabular-nums">
                            Completed
                          </span>
                        ) : (
                          <form action={markPaymentPaid}>
                            <input type="hidden" name="paymentId" value={p.id} />
                            <SubmitButton
                              pendingText="Updating..."
                              className={`!text-xs !px-4 !py-2 !rounded-lg ${
                                late ? '!bg-red-600 hover:!bg-red-700' : ''
                              }`}
                            >
                              {late ? 'Pay Now (Late)' : 'Mark as Paid'}
                            </SubmitButton>
                          </form>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </section>

            {/* Lease Summaries */}
            {leases.length > 0 && (
              <section className="surface-card p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-8 w-8 rounded-lg bg-zinc-100 text-zinc-800 inline-flex items-center justify-center">
                    <FileSearch className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-zinc-950">Lease Summary</h2>
                    <p className="text-xs text-zinc-500">Plain-English overview and flagged clauses.</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {leases.map((l) => (
                    <div
                      key={l.id}
                      className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA]/70 p-4 space-y-3"
                    >
                      <div className="space-y-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                          Summary
                        </p>
                        <p className="text-sm text-zinc-800 leading-relaxed">{l.ai_summary}</p>
                      </div>
                      <div className="rounded-xl border border-red-200/70 bg-red-50/70 p-3 flex items-start gap-2 text-xs text-red-800">
                        <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-red-700">
                            Red Flags
                          </p>
                          <p className="leading-relaxed">{l.red_flags}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Maintenance Triage */}
            <section className="surface-card p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-8 w-8 rounded-lg bg-zinc-100 text-zinc-800 inline-flex items-center justify-center">
                    <Wrench className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-zinc-950">Maintenance Requests</h2>
                    <p className="text-xs text-zinc-500">
                      Attach a photo and description for instant AI classification.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                  <Sparkles className="h-3 w-3 text-amber-500" />
                  AI Triage Enabled
                </span>
              </div>

              <form
                action={createTicket}
                className="space-y-3.5 rounded-2xl border border-zinc-200/80 bg-[#FAFAFA] p-4 sm:p-5"
              >
                <input type="hidden" name="unitId" value={unit.id} />
                <div className="space-y-1.5">
                  <label htmlFor="ticket-description" className="text-xs font-medium text-zinc-700">
                    What needs attention?
                  </label>
                  <textarea
                    id="ticket-description"
                    name="description"
                    required
                    rows={3}
                    placeholder="Describe the issue (e.g., Water leaking slowly under the kitchen sink)..."
                    className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div className="sm:col-span-8">
                    <FileDropzone
                      name="photo"
                      label="Upload issue photo"
                      hint="Optional · PNG, JPG or WEBP up to 5 MB"
                      compact
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <SubmitButton pendingText="Triaging with AI..." className="w-full !text-xs !py-3">
                      <Sparkles className="h-3.5 w-3.5" />
                      Submit &amp; Triage
                    </SubmitButton>
                  </div>
                </div>
              </form>

              {tickets.length > 0 && (
                <div className="space-y-3">
                  {tickets.map((t) => {
                    const isUrgent = t.urgency === 'emergency' || t.urgency === 'high'
                    return (
                      <div
                        key={t.id}
                        className="rounded-xl border border-zinc-200/80 bg-white p-4 space-y-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-zinc-100 border border-zinc-200/70 px-2 py-0.5 font-semibold text-zinc-800">
                              {t.category}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                                isUrgent
                                  ? 'bg-red-50 text-red-700 border-red-200'
                                  : t.urgency === 'medium'
                                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                                  : 'bg-zinc-50 text-zinc-600 border-zinc-200'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isUrgent
                                    ? 'bg-red-500'
                                    : t.urgency === 'medium'
                                    ? 'bg-amber-500'
                                    : 'bg-zinc-400'
                                }`}
                              />
                              {t.urgency}
                            </span>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                              t.status === 'resolved'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border-amber-200'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                t.status === 'resolved' ? 'bg-emerald-500' : 'bg-amber-500'
                              }`}
                            />
                            {t.status}
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                          {t.photo_url && (
                            <PhotoThumbnail
                              src={t.photo_url}
                              alt="Maintenance issue"
                              className="w-full sm:w-40 h-32 sm:h-24 shrink-0"
                            />
                          )}
                          <div className="min-w-0 flex-1 space-y-2.5">
                            <p className="text-sm text-zinc-900 leading-relaxed">
                              {t.description}
                            </p>
                            {t.ai_advice && (
                              <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-gradient-to-br from-amber-50/80 to-white p-3 text-xs text-zinc-700">
                                <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                                <div className="space-y-0.5">
                                  <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                                    AI Triage Advice
                                  </p>
                                  <p className="leading-relaxed">{t.ai_advice}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}
