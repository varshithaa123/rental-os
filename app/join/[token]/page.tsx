import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { AlertCircle, ShieldAlert, ArrowLeft } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'

function StatusShell({
  icon,
  title,
  message,
  ctaHref,
  ctaLabel,
}: {
  icon: React.ReactNode
  title: string
  message: string
  ctaHref?: string
  ctaLabel?: string
}) {
  return (
    <main className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center p-6 bg-grid-subtle">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="flex justify-center">
          <Link href="/">
            <BrandLogo />
          </Link>
        </div>

        <div className="surface-card p-8 space-y-4">
          <div className="mx-auto h-11 w-11 rounded-2xl bg-zinc-100 text-zinc-700 flex items-center justify-center">
            {icon}
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-semibold tracking-tight text-zinc-950">{title}</h1>
            <p className="text-sm text-zinc-600 leading-relaxed">{message}</p>
          </div>
          {ctaHref && ctaLabel && (
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.14)] hover:bg-zinc-800 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{ctaLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </main>
  )
}

export default async function JoinUnitPage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect(`/signup?next=${encodeURIComponent(`/join/${token}`)}`)
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  const role = profile?.role ?? user.user_metadata?.role
  if (role === 'landlord') {
    return (
      <StatusShell
        icon={<ShieldAlert className="h-5 w-5 text-amber-600" />}
        title="Tenant Invite Link"
        message="You're currently signed in as a landlord. Please sign in with a tenant account to join this unit."
        ctaHref="/landlord"
        ctaLabel="Back to Landlord Dashboard"
      />
    )
  }

  const { data: unit } = await supabase
    .from('units')
    .select('id, label, rent, tenant_id')
    .eq('invite_token', token)
    .maybeSingle()

  if (!unit) {
    return (
      <StatusShell
        icon={<AlertCircle className="h-5 w-5 text-red-600" />}
        title="Invalid Invite Link"
        message="This invite link does not match any active unit. Double-check the URL with your landlord."
        ctaHref="/"
        ctaLabel="Return Home"
      />
    )
  }

  if (unit.tenant_id && unit.tenant_id !== user.id) {
    return (
      <StatusShell
        icon={<ShieldAlert className="h-5 w-5 text-amber-600" />}
        title="Unit Already Occupied"
        message="This unit has already been claimed by another tenant."
        ctaHref="/tenant"
        ctaLabel="Go to Tenant Dashboard"
      />
    )
  }

  if (!unit.tenant_id) {
    const { data: claimed, error: updateError } = await supabase
      .from('units')
      .update({ tenant_id: user.id })
      .eq('id', unit.id)
      .is('tenant_id', null)
      .select('id')
      .maybeSingle()

    if (updateError) {
      console.error('Failed to assign tenant to unit:', updateError)
      return (
        <StatusShell
          icon={<AlertCircle className="h-5 w-5 text-red-600" />}
          title="Could Not Join Unit"
          message="Please try again or contact your landlord."
          ctaHref="/"
          ctaLabel="Return Home"
        />
      )
    }

    if (claimed) {
      const dueDate = new Date()
      dueDate.setDate(dueDate.getDate() + 5)
      const dueDateStr = `${dueDate.getFullYear()}-${String(dueDate.getMonth() + 1).padStart(2, '0')}-${String(dueDate.getDate()).padStart(2, '0')}`

      const { error: paymentError } = await supabase.from('payments').insert({
        unit_id: unit.id,
        tenant_id: user.id,
        amount: unit.rent,
        due_date: dueDateStr,
      })

      if (paymentError) {
        console.error('Failed to create initial rent payment:', paymentError)
      }
    }
  }

  redirect('/tenant')
}
