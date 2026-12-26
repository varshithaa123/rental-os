import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import {
  LogOut,
  Users,
  Wallet,
  Wrench,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Building2,
  Camera,
  FileSearch,
  AlertTriangle,
  Clock,
  AlertCircle,
  ShieldCheck,
  Mail,
} from 'lucide-react'
import { createUnit } from '@/app/actions/units'
import { signOut } from '@/app/actions/auth'
import { generateNextRent } from '@/app/actions/payments'
import { resolveTicket } from '@/app/actions/maintenance'
import { saveInspection } from '@/app/actions/inspections'
import { analyzeLease } from '@/app/actions/leases'
import { BrandLogo } from '@/components/BrandLogo'
import { CopyInviteButton } from '@/components/CopyInviteButton'
import { SubmitButton } from '@/components/SubmitButton'
import { AddUnitDrawer } from '@/components/AddUnitDrawer'
import { UnitTabs } from '@/components/UnitTabs'
import { FileDropzone } from '@/components/FileDropzone'
import { PhotoThumbnail } from '@/components/PhotoThumbnail'
import { getTodayISO } from '@/lib/utils'
import type { LandlordUnit } from '@/lib/types'

export default async function LandlordPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?next=/landlord')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  const role = profile?.role ?? user.user_metadata?.role
  if (role === 'tenant') redirect('/tenant')

  const { data: units } = await supabase
    .from('units')
    .select(
      '*, tenant:tenant_id(name, email), payments(id, amount, due_date, paid_at), maintenance_tickets(id, description, category, urgency, ai_advice, status, photo_url, created_at), inspections(id, type, notes, ai_report, photo_url, created_at), leases(id, ai_summary, red_flags, created_at)'
    )
    .eq('landlord_id', user.id)
    .order('created_at', { ascending: false })

  const today = getTodayISO()
  const unitList = (units || []) as LandlordUnit[]
  const occupiedCount = unitList.filter((u) => u.tenant).length
  const occupancyPct = unitList.length ? Math.round((occupiedCount / unitList.length) * 100) : 0
  const totalMonthlyRent = unitList.reduce((sum, u) => sum + Number(u.rent || 0), 0)
  const openTickets = unitList.reduce(
    (sum, u) =>
      sum + (u.maintenance_tickets?.filter((t) => t.status !== 'resolved').length || 0),
    0
  )

  const displayName =
    typeof user.user_metadata?.name === 'string' && user.user_metadata.name.trim()
      ? user.user_metadata.name.trim().split(' ')[0]
      : null

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-950">
      {/* Sticky Glassmorphic Navbar */}
      <nav className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/75 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="shrink-0">
              <BrandLogo />
            </Link>
            <span className="hidden sm:inline-block h-4 w-px bg-zinc-200" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
              Landlord Console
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

      <main className="max-w-6xl mx-auto px-5 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Greeting Header + Add Unit Drawer */}
        <header className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-500">
                Portfolio Overview
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                {displayName ? `Welcome back, ${displayName}` : 'Your rental portfolio'}
              </h1>
              <p className="text-sm text-zinc-500">
                Monitor occupancy, rent collection, AI-triaged repairs, and inspections.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-600 shadow-[0_1px_2px_rgba(0,0,0,0.03)] shrink-0">
              <span
                className={`h-2 w-2 rounded-full ${
                  openTickets > 0 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
              />
              <span className="tabular-nums font-medium text-zinc-900">{occupancyPct}%</span>
              <span>occupied</span>
            </div>
          </div>

          <AddUnitDrawer action={createUnit} defaultOpen={unitList.length === 0} />
        </header>

        {/* KPI Stat Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="surface-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Portfolio &amp; Occupancy
              </span>
              <span className="h-8 w-8 rounded-lg bg-zinc-100 text-zinc-700 inline-flex items-center justify-center">
                <Users className="h-4 w-4" />
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-3xl font-semibold tracking-tight tabular-nums text-zinc-950">
                {unitList.length}{' '}
                <span className="text-sm font-medium text-zinc-500">
                  {unitList.length === 1 ? 'Unit' : 'Units'}
                </span>
              </p>
              <span className="text-xs font-semibold tabular-nums text-zinc-700">
                {occupancyPct}%
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-zinc-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-zinc-950 transition-all duration-500"
                  style={{ width: `${occupancyPct}%` }}
                />
              </div>
              <p className="text-xs text-zinc-500 tabular-nums">
                {occupiedCount} occupied · {unitList.length - occupiedCount} vacant
              </p>
            </div>
          </div>

          <div className="surface-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Monthly Rent Roll
              </span>
              <span className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
                <Wallet className="h-4 w-4" />
              </span>
            </div>
            <p className="text-3xl font-semibold tracking-tight tabular-nums text-zinc-950">
              ₹{totalMonthlyRent.toLocaleString()}
            </p>
            <p className="text-xs text-zinc-500">
              Expected recurring rent across all units
            </p>
          </div>

          <div className="surface-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Open Maintenance
              </span>
              <span
                className={`h-8 w-8 rounded-lg inline-flex items-center justify-center ${
                  openTickets > 0
                    ? 'bg-amber-50 text-amber-600'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                <Wrench className="h-4 w-4" />
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-semibold tracking-tight tabular-nums text-zinc-950">
                {openTickets}
              </p>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  openTickets > 0
                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    openTickets > 0 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                />
                {openTickets === 0 ? 'All clear' : 'Needs review'}
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              {openTickets === 0
                ? 'No pending repair tickets right now'
                : 'AI-triaged requests awaiting resolution'}
            </p>
          </div>
        </section>

        {/* Units List */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-950 tracking-tight">
              Units ({unitList.length})
            </h2>
          </div>

          {unitList.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center space-y-3">
              <div className="mx-auto h-11 w-11 rounded-2xl bg-zinc-100 text-zinc-500 flex items-center justify-center">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-zinc-900">No units in your portfolio yet</p>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Use the form above to add your first unit and generate a one-click tenant invite link.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {unitList.map((unit) => {
                const payments = [...(unit.payments || [])].sort((a, b) =>
                  b.due_date.localeCompare(a.due_date)
                )
                const tickets = [...(unit.maintenance_tickets || [])].sort((a, b) =>
                  (b.created_at || '').localeCompare(a.created_at || '')
                )
                const openUnitTickets = tickets.filter((t) => t.status !== 'resolved').length
                const inspections = [...(unit.inspections || [])].sort((a, b) =>
                  (b.created_at || '').localeCompare(a.created_at || '')
                )
                const leases = [...(unit.leases || [])].sort((a, b) =>
                  (b.created_at || '').localeCompare(a.created_at || '')
                )
                const latestPayment = payments[0]
                const isLate =
                  latestPayment && !latestPayment.paid_at && latestPayment.due_date < today
                const tenantInitial = (unit.tenant?.name || unit.tenant?.email || 'T')
                  .charAt(0)
                  .toUpperCase()

                return (
                  <article key={unit.id} className="surface-card overflow-hidden">
                    {/* Unit Header */}
                    <div className="p-5 sm:p-6 border-b border-zinc-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-semibold tracking-tight text-zinc-950">
                            {unit.label}
                          </h3>

                          {unit.tenant ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              Occupied
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-500">
                              <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
                              Vacant
                            </span>
                          )}

                          {latestPayment && (
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                                latestPayment.paid_at
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : isLate
                                  ? 'bg-red-50 text-red-700 border-red-200'
                                  : 'bg-amber-50 text-amber-700 border-amber-200'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  latestPayment.paid_at
                                    ? 'bg-emerald-500'
                                    : isLate
                                    ? 'bg-red-500'
                                    : 'bg-amber-500'
                                }`}
                              />
                              {latestPayment.paid_at
                                ? 'Rent Paid'
                                : isLate
                                ? 'Rent Late'
                                : 'Rent Pending'}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 tabular-nums">
                          <span>
                            Rent: <strong className="text-zinc-900 font-semibold">₹{Number(unit.rent).toLocaleString()}</strong>/mo
                          </span>
                          <span>
                            Deposit: <strong className="text-zinc-900 font-semibold">₹{Number(unit.deposit || 0).toLocaleString()}</strong>
                          </span>
                        </div>
                      </div>

                      {/* Tenant Badge or Invite Button */}
                      {unit.tenant ? (
                        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5">
                          <div className="h-8 w-8 rounded-full bg-zinc-950 text-white text-xs font-semibold flex items-center justify-center shrink-0">
                            {tenantInitial}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-zinc-900 truncate">
                              {unit.tenant.name || 'Tenant'}
                            </p>
                            <p className="text-[11px] text-zinc-500 inline-flex items-center gap-1 truncate">
                              <Mail className="h-3 w-3 shrink-0" />
                              <span className="truncate">{unit.tenant.email}</span>
                            </p>
                          </div>
                          {unit.tenant_id && (
                            <Link
                              href={`/passport/${unit.tenant_id}`}
                              target="_blank"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-zinc-800 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition"
                            >
                              <ShieldCheck className="h-3.5 w-3.5" />
                              <span>Passport</span>
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                          )}
                        </div>
                      ) : (
                        <CopyInviteButton token={unit.invite_token} />
                      )}
                    </div>

                    {/* Segmented Internal Tabs */}
                    <div className="p-5 sm:p-6 bg-[#FAFAFA]/60">
                      <UnitTabs
                        hasTenant={Boolean(unit.tenant)}
                        counts={{
                          rent: payments.length,
                          openTickets: openUnitTickets,
                          tickets: tickets.length,
                          inspections: inspections.length,
                          leases: leases.length,
                        }}
                        rentPanel={
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
                                  Rent Ledger
                                </h4>
                                <p className="text-[11px] text-zinc-500">
                                  Track monthly rent dues and payment status.
                                </p>
                              </div>
                              {unit.tenant && (
                                <form action={generateNextRent}>
                                  <input type="hidden" name="unitId" value={unit.id} />
                                  <input type="hidden" name="amount" value={unit.rent} />
                                  <SubmitButton
                                    pendingText="Generating..."
                                    className="!bg-white !text-zinc-900 border border-zinc-200 hover:!bg-zinc-50 hover:!border-zinc-300 !px-3 !py-1.5 !text-xs !rounded-lg !shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                                  >
                                    + Next Month&apos;s Rent
                                  </SubmitButton>
                                </form>
                              )}
                            </div>

                            {!unit.tenant ? (
                              <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-6 text-center text-xs text-zinc-500">
                                Share the invite link above to activate this unit&apos;s rent ledger.
                              </div>
                            ) : payments.length === 0 ? (
                              <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-6 text-center text-xs text-zinc-500">
                                No rent payments generated yet.
                              </div>
                            ) : (
                              <div className="divide-y divide-zinc-100 rounded-xl border border-zinc-200/80 bg-white overflow-hidden">
                                {payments.map((p) => {
                                  const late = !p.paid_at && p.due_date < today
                                  return (
                                    <div
                                      key={p.id}
                                      className="px-4 py-3 flex items-center justify-between gap-4 hover:bg-zinc-50/70 transition"
                                    >
                                      <div className="flex items-center gap-3 min-w-0">
                                        {p.paid_at ? (
                                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                                        ) : late ? (
                                          <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                                        ) : (
                                          <Clock className="h-4 w-4 text-amber-600 shrink-0" />
                                        )}
                                        <div className="min-w-0">
                                          <p className="text-sm font-semibold tabular-nums text-zinc-950">
                                            ₹{Number(p.amount).toLocaleString()}
                                          </p>
                                          <p className="text-[11px] text-zinc-500 tabular-nums">
                                            Due {p.due_date}
                                          </p>
                                        </div>
                                      </div>

                                      <span
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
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
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        }
                        maintenancePanel={
                          <div className="space-y-3">
                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
                                Maintenance Tickets
                              </h4>
                              <p className="text-[11px] text-zinc-500">
                                Issues submitted by tenants with instant AI triage &amp; recommendations.
                              </p>
                            </div>

                            {tickets.length === 0 ? (
                              <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-6 text-center text-xs text-zinc-500">
                                No maintenance tickets reported for this unit.
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {tickets.map((t) => {
                                  const isUrgent = t.urgency === 'emergency' || t.urgency === 'high'
                                  return (
                                    <div
                                      key={t.id}
                                      className="rounded-xl border border-zinc-200/80 bg-white p-4 space-y-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                                    >
                                      <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="flex flex-wrap items-center gap-2 text-xs">
                                          <span className="rounded-md bg-zinc-100 border border-zinc-200/70 px-2 py-0.5 font-semibold text-zinc-800">
                                            {t.category}
                                          </span>
                                          <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide border ${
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
                                          <span
                                            className={`inline-flex items-center gap-1 text-[11px] font-medium capitalize ${
                                              t.status === 'resolved'
                                                ? 'text-emerald-700'
                                                : 'text-amber-700'
                                            }`}
                                          >
                                            · {t.status}
                                          </span>
                                        </div>

                                        {t.status !== 'resolved' && (
                                          <form action={resolveTicket} className="shrink-0">
                                            <input type="hidden" name="ticketId" value={t.id} />
                                            <SubmitButton
                                              pendingText="Resolving..."
                                              className="!px-3 !py-1.5 !text-xs !rounded-lg"
                                            >
                                              <CheckCircle2 className="h-3.5 w-3.5" />
                                              Mark Resolved
                                            </SubmitButton>
                                          </form>
                                        )}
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
                          </div>
                        }
                        inspectionsPanel={
                          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                            {/* Form */}
                            <form
                              action={saveInspection}
                              className="lg:col-span-2 rounded-xl border border-zinc-200/80 bg-white p-4 space-y-3 h-fit"
                            >
                              <div className="flex items-center gap-2">
                                <span className="h-7 w-7 rounded-lg bg-zinc-100 text-zinc-800 inline-flex items-center justify-center">
                                  <Camera className="h-3.5 w-3.5" />
                                </span>
                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-900">
                                    New Inspection
                                  </h4>
                                  <p className="text-[11px] text-zinc-500">
                                    Move-out runs an AI damage diff.
                                  </p>
                                </div>
                              </div>

                              <input type="hidden" name="unitId" value={unit.id} />

                              <div className="space-y-1">
                                <label className="text-[11px] font-medium text-zinc-600">
                                  Inspection Type
                                </label>
                                <select
                                  name="type"
                                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3 py-2 text-xs text-zinc-900 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
                                >
                                  <option value="move_in">Move-In Inspection</option>
                                  <option value="move_out">Move-Out Inspection (Runs AI Diff)</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="text-[11px] font-medium text-zinc-600">
                                  Condition Notes
                                </label>
                                <textarea
                                  name="notes"
                                  required
                                  rows={3}
                                  placeholder="Note walls, flooring, appliances, fixtures..."
                                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
                                />
                              </div>

                              <FileDropzone
                                name="photo"
                                label="Add inspection photo"
                                hint="PNG, JPG or WEBP up to 5 MB"
                                compact
                              />

                              <SubmitButton pendingText="Analyzing..." className="w-full !text-xs !py-2">
                                Save Inspection
                              </SubmitButton>
                            </form>

                            {/* History */}
                            <div className="lg:col-span-3 space-y-2.5">
                              {inspections.length === 0 ? (
                                <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-8 text-center text-xs text-zinc-500 h-full flex items-center justify-center">
                                  No inspections logged yet. Start with a Move-In record.
                                </div>
                              ) : (
                                inspections.map((insp) => (
                                  <div
                                    key={insp.id}
                                    className="rounded-xl border border-zinc-200/80 bg-white p-4 space-y-3"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                                          insp.type === 'move_out'
                                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                                            : 'bg-zinc-100 text-zinc-700 border-zinc-200'
                                        }`}
                                      >
                                        {insp.type.replaceAll('_', '-')}
                                      </span>
                                      <span className="text-[11px] text-zinc-400 tabular-nums">
                                        {new Date(insp.created_at).toLocaleDateString('en-IN', {
                                          day: 'numeric',
                                          month: 'short',
                                          year: 'numeric',
                                        })}
                                      </span>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3">
                                      {insp.photo_url && (
                                        <PhotoThumbnail
                                          src={insp.photo_url}
                                          alt="Inspection photo"
                                          className="w-full sm:w-32 h-24 shrink-0"
                                        />
                                      )}
                                      <p className="text-xs text-zinc-800 leading-relaxed flex-1">
                                        {insp.notes}
                                      </p>
                                    </div>

                                    {insp.ai_report && (
                                      <div className="rounded-xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50/60 to-white p-3 space-y-1">
                                        <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
                                          <Sparkles className="h-3 w-3" />
                                          AI Damage Diff Report
                                        </p>
                                        <p className="text-xs text-zinc-700 whitespace-pre-line leading-relaxed">
                                          {insp.ai_report}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                        }
                        leasesPanel={
                          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                            {/* Form */}
                            <form
                              action={analyzeLease}
                              className="lg:col-span-2 rounded-xl border border-zinc-200/80 bg-white p-4 space-y-3 h-fit"
                            >
                              <div className="flex items-center gap-2">
                                <span className="h-7 w-7 rounded-lg bg-zinc-100 text-zinc-800 inline-flex items-center justify-center">
                                  <FileSearch className="h-3.5 w-3.5" />
                                </span>
                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-900">
                                    Scan Lease Agreement
                                  </h4>
                                  <p className="text-[11px] text-zinc-500">
                                    Summarize terms &amp; spot risky clauses.
                                  </p>
                                </div>
                              </div>

                              <input type="hidden" name="unitId" value={unit.id} />

                              <textarea
                                name="rawText"
                                required
                                rows={5}
                                placeholder="Paste lease clauses or full agreement text..."
                                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
                              />

                              <SubmitButton pendingText="Scanning..." className="w-full !text-xs !py-2">
                                Analyze Lease
                              </SubmitButton>
                            </form>

                            {/* Analyzed Leases */}
                            <div className="lg:col-span-3 space-y-2.5">
                              {leases.length === 0 ? (
                                <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-8 text-center text-xs text-zinc-500 h-full flex items-center justify-center">
                                  No lease scans yet. Paste an agreement to generate a plain-English summary.
                                </div>
                              ) : (
                                leases.map((l) => (
                                  <div
                                    key={l.id}
                                    className="rounded-xl border border-zinc-200/80 bg-white p-4 space-y-3"
                                  >
                                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                                      <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-zinc-600">
                                        <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                                        AI Analysis
                                      </span>
                                      <span className="tabular-nums">
                                        {new Date(l.created_at).toLocaleDateString('en-IN', {
                                          day: 'numeric',
                                          month: 'short',
                                          year: 'numeric',
                                        })}
                                      </span>
                                    </div>

                                    <div className="space-y-1">
                                      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                                        Plain-English Summary
                                      </p>
                                      <p className="text-xs text-zinc-800 leading-relaxed">
                                        {l.ai_summary}
                                      </p>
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
                                ))
                              )}
                            </div>
                          </div>
                        }
                      />
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
