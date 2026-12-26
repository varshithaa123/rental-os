import Link from 'next/link'
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Wrench,
  FileSearch,
  Camera,
  CheckCircle2,
  AlertTriangle,
  Users,
  Wallet,
  Building2,
  Link2,
  TrendingUp,
} from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-950 flex flex-col">
      {/* Sticky Glassmorphic Navbar */}
      <nav className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/75 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <BrandLogo />
          </Link>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-500">
            <a href="#features" className="hover:text-zinc-950 transition">
              Features
            </a>
            <a href="#passport" className="hover:text-zinc-950 transition">
              Passport
            </a>
            <a href="#how-it-works" className="hover:text-zinc-950 transition">
              How it works
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-950 px-3 py-2 rounded-lg transition"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 text-sm font-medium bg-zinc-950 text-white px-4 py-2 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.16)] hover:bg-zinc-800 transition"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5 hidden sm:inline" />
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section with Radial Grid */}
        <section className="relative overflow-hidden border-b border-zinc-200/70">
          <div aria-hidden="true" className="absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_55%,transparent_100%)]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-gradient-to-r from-emerald-200/35 via-zinc-200/20 to-indigo-200/35 blur-3xl"
          />

          <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-16 sm:pt-24 pb-20 sm:pb-24 space-y-14 sm:space-y-16">
            {/* Hero Copy */}
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-[0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur">
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>AI-Native Property Management</span>
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              </div>

              <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.035em] text-zinc-950 leading-[1.05]">
                Renting, without the
                <span className="block bg-gradient-to-b from-zinc-950 via-zinc-700 to-zinc-500 bg-clip-text text-transparent">
                  spreadsheets or guesswork.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 max-w-xl mx-auto leading-relaxed">
                Manage units, track rent in real time, issue verified Tenant Passports, and let AI handle maintenance triage, damage diffs, and lease red flags.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link
                  href="/signup"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 text-sm font-medium text-white shadow-[0_4px_14px_rgba(9,9,11,0.18)] hover:bg-zinc-800 active:scale-[0.99] transition"
                >
                  <span>Start as Landlord or Tenant</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3 text-sm font-medium text-zinc-800 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-zinc-300 hover:bg-zinc-50 transition"
                >
                  Sign in to Dashboard
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Built for landlords &amp; tenants
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  One-click invite links
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Shareable Tenant Passport
                </span>
              </div>
            </div>

            {/* Realistic Product Preview Mockup */}
            <div className="relative mx-auto max-w-5xl">
              <div
                aria-hidden="true"
                className="absolute -inset-x-6 -bottom-6 top-8 rounded-3xl bg-gradient-to-b from-zinc-200/50 to-transparent blur-2xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-[0_24px_60px_-24px_rgba(9,9,11,0.18)] ring-1 ring-zinc-950/[0.03]">
                {/* Window Chrome */}
                <div className="flex items-center justify-between border-b border-zinc-200/80 bg-zinc-50/80 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 rounded-md border border-zinc-200/80 bg-white px-3 py-1 text-[11px] font-mono text-zinc-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    rentalos.app/landlord
                  </div>
                  <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 text-[10px] font-medium text-zinc-600">
                    Live Preview
                  </span>
                </div>

                {/* Dashboard Preview Body */}
                <div className="p-5 sm:p-7 space-y-5 bg-[#FAFAFA]">
                  {/* Mock KPI Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="rounded-xl border border-zinc-200/80 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                          Occupancy
                        </span>
                        <span className="h-7 w-7 rounded-lg bg-zinc-100 text-zinc-700 inline-flex items-center justify-center">
                          <Users className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                        92%
                      </p>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-100 overflow-hidden">
                        <div className="h-full w-[92%] rounded-full bg-zinc-950" />
                      </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200/80 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                          Monthly Rent Roll
                        </span>
                        <span className="h-7 w-7 rounded-lg bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
                          <Wallet className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                        ₹3,45,000
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                        <TrendingUp className="h-3 w-3" />
                        11 of 12 paid on time
                      </p>
                    </div>

                    <div className="rounded-xl border border-zinc-200/80 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                          AI Triage Queue
                        </span>
                        <span className="h-7 w-7 rounded-lg bg-amber-50 text-amber-600 inline-flex items-center justify-center">
                          <Wrench className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                        1 Open
                      </p>
                      <p className="mt-1.5 text-[11px] text-zinc-500">
                        Auto-classified in 1.2s
                      </p>
                    </div>
                  </div>

                  {/* Mock Unit + AI Triage Snippet */}
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-3.5">
                    <div className="lg:col-span-3 rounded-xl border border-zinc-200/80 bg-white p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-sm text-zinc-950">Flat 4B · Koramangala</p>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              Rent Paid
                            </span>
                          </div>
                          <p className="text-xs text-zinc-500 tabular-nums mt-0.5">
                            ₹32,000/mo · Deposit ₹1,20,000
                          </p>
                        </div>
                        <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700">
                          Aarav Mehta
                        </span>
                      </div>

                      <div className="rounded-xl border border-amber-200/80 bg-gradient-to-br from-amber-50/70 to-white p-3.5 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-900">
                              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                              AI Maintenance Triage
                            </span>
                            <span className="rounded-full bg-white border border-zinc-200 px-2 py-0.5 text-[10px] font-medium text-zinc-700">
                              Plumbing
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-red-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                            High
                          </span>
                        </div>
                        <p className="text-xs text-zinc-800 font-medium">
                          &ldquo;Water dripping steadily from the P-trap beneath the kitchen sink.&rdquo;
                        </p>
                        <p className="text-[11px] text-zinc-600 leading-relaxed">
                          <strong className="text-zinc-900">Next step:</strong> Turn off the shut-off valve, place a basin under the pipe, and dispatch a licensed plumber within 4 hours.
                        </p>
                      </div>
                    </div>

                    {/* Mini Passport Preview */}
                    <div className="lg:col-span-2 passport-metallic rounded-xl p-5 text-white ring-1 ring-white/10 flex flex-col justify-between gap-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Tenant Passport
                        </span>
                        <span className="rounded-full border border-amber-400/30 bg-amber-400/15 px-2 py-0.5 text-[10px] font-medium text-amber-200">
                          Gold
                        </span>
                      </div>
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-zinc-500">Holder</p>
                          <p className="text-sm font-semibold">Aarav Mehta</p>
                        </div>
                        <p className="text-3xl font-semibold tabular-nums leading-none">84</p>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] text-zinc-400">
                          <span>Verified on-time streak</span>
                          <span className="tabular-nums text-emerald-300">100%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full w-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento-Grid Features Section */}
        <section id="features" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 sm:py-24 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Platform Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950">
              Everything required to run modern rentals.
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Every workflow pairs structured property records with fast, grounded AI so both landlords and tenants spend less time chasing messages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {/* Bento 1: AI Maintenance Triage (Wide) */}
            <div className="surface-card md:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-6 group hover:border-zinc-300 transition">
              <div className="space-y-3 max-w-lg">
                <div className="h-10 w-10 rounded-xl bg-zinc-950 text-white flex items-center justify-center shadow-sm">
                  <Wrench className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">AI Maintenance Triage (Vision)</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Tenants upload a photo and short note. Vision AI instantly classifies trade category, assigns urgency, and recommends immediate next steps.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { label: 'Category', value: 'Plumbing', badge: 'Auto-routed' },
                  { label: 'Urgency', value: 'Emergency', badge: 'Red flag', red: true },
                  { label: 'Response', value: 'Actionable', badge: 'AI advice' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-3 space-y-1"
                  >
                    <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                      {item.label}
                    </p>
                    <p className={`text-sm font-semibold ${item.red ? 'text-red-700' : 'text-zinc-900'}`}>
                      {item.value}
                    </p>
                    <p className="text-[11px] text-zinc-500">{item.badge}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bento 2: Move-In / Out Damage Diff */}
            <div className="surface-card md:col-span-2 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-zinc-300 transition">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-xl bg-zinc-100 text-zinc-900 border border-zinc-200/80 flex items-center justify-center">
                  <Camera className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">Move-In / Out Diff</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Separate real tenant-caused damage from normal wear and tear with clear deposit verdicts.
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-red-200/70 bg-red-50/60 px-3 py-2 text-xs">
                  <span className="font-medium text-red-800">New Damage</span>
                  <span className="text-red-700 font-semibold tabular-nums">1 item</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-2 text-xs">
                  <span className="font-medium text-zinc-700">Normal Wear</span>
                  <span className="text-zinc-600 font-semibold tabular-nums">3 items</span>
                </div>
              </div>
            </div>

            {/* Bento 3: Lease Red-Flag Scanner */}
            <div className="surface-card md:col-span-2 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-zinc-300 transition">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-xl bg-zinc-100 text-zinc-900 border border-zinc-200/80 flex items-center justify-center">
                  <FileSearch className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">Lease Red-Flag Scanner</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Turn dense rental agreements into plain-English summaries and catch risky clauses before signing.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs text-amber-900 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Unusual 90-day lock-in penalty detected in Clause 7.2</span>
              </div>
            </div>

            {/* Bento 4: Verified Tenant Passport (Wide Dark) */}
            <div
              id="passport"
              className="passport-metallic md:col-span-4 rounded-2xl p-6 sm:p-7 text-white ring-1 ring-white/10 shadow-[0_18px_45px_-22px_rgba(9,9,11,0.55)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div className="space-y-3 max-w-md">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portable Reputation
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  Verified Tenant Passport
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Every on-time rent payment builds a verifiable score and tier badge (Starter, Silver, Gold) tenants can share directly with future landlords.
                </p>
              </div>

              <div className="w-full sm:w-56 shrink-0 rounded-xl border border-white/10 bg-white/[0.05] backdrop-blur p-4 space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-400">Reputation Score</span>
                  <span className="text-amber-300 font-medium">Gold</span>
                </div>
                <p className="text-3xl font-semibold tabular-nums tracking-tight">72 <span className="text-xs font-normal text-zinc-400">pts</span></p>
                <div className="space-y-1.5">
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300" />
                  </div>
                  <p className="text-[10px] text-zinc-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Public shareable link ready
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-t border-zinc-200/70 bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 py-20 space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                How It Works
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                From vacancy to verified tenancy in minutes.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  step: '01',
                  icon: <Building2 className="h-4 w-4" />,
                  title: 'Create your unit',
                  desc: 'Set monthly rent and security deposit. Rental OS generates a private invite token automatically.',
                },
                {
                  step: '02',
                  icon: <Link2 className="h-4 w-4" />,
                  title: 'Invite your tenant',
                  desc: 'Share the one-click link. When your tenant signs up, their rent ledger and dashboard activate instantly.',
                },
                {
                  step: '03',
                  icon: <Sparkles className="h-4 w-4" />,
                  title: 'Automate & build trust',
                  desc: 'Track payments, triage maintenance with Vision AI, run damage diffs, and grow a verified Passport score.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-zinc-200/80 bg-[#FAFAFA] p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="h-9 w-9 rounded-xl bg-white border border-zinc-200/80 text-zinc-900 flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                      {item.icon}
                    </span>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">{item.step}</span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold tracking-tight text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA Band */}
        <section className="max-w-6xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
          <div className="passport-metallic rounded-3xl px-6 py-12 sm:px-12 sm:py-16 text-center text-white ring-1 ring-white/10 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight max-w-xl mx-auto">
              Ready to upgrade how you manage rentals?
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md mx-auto">
              Create your landlord or tenant account in under a minute.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <Link
                href="/signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition"
              >
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-zinc-200/80 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <p className="text-xs text-zinc-500">
            AI-powered property operations &amp; verified Tenant Passports.
          </p>
          <div className="flex items-center gap-5 text-xs font-medium text-zinc-500">
            <Link href="/login" className="hover:text-zinc-950 transition">
              Log in
            </Link>
            <Link href="/signup" className="hover:text-zinc-950 transition">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
