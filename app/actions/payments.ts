'use server'

import { createClient } from '@/lib/supabase/server'
import { addMonthsToDate, getTodayISO } from '@/lib/utils'
import { revalidatePath } from 'next/cache'

export async function markPaymentPaid(formData: FormData): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  const paymentId = String(formData.get('paymentId') || '').trim()
  if (!paymentId) return

  const { data: payment, error: fetchError } = await supabase
    .from('payments')
    .select('id, due_date, paid_at')
    .eq('id', paymentId)
    .eq('tenant_id', user.id)
    .maybeSingle()

  if (fetchError) {
    console.error('Failed to load payment:', fetchError)
    return
  }

  if (!payment || payment.paid_at) return

  const now = new Date()
  const today = getTodayISO()
  const onTime = today <= payment.due_date

  const { error: updateError } = await supabase
    .from('payments')
    .update({ paid_at: now.toISOString() })
    .eq('id', paymentId)
    .eq('tenant_id', user.id)
    .is('paid_at', null)

  if (updateError) {
    console.error('Failed to mark payment as paid:', updateError)
    return
  }

  const { error: eventError } = await supabase.from('passport_events').insert({
    tenant_id: user.id,
    weight: onTime ? 10 : 2,
    reason: onTime
      ? `On-time rent payment (${payment.due_date})`
      : `Late rent payment (${payment.due_date})`,
  })

  if (eventError) {
    console.error('Failed to record passport event:', eventError)
  }

  revalidatePath('/tenant')
  revalidatePath('/landlord')
  revalidatePath(`/passport/${user.id}`)
}

export async function generateNextRent(formData: FormData): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  const unitId = String(formData.get('unitId') || '').trim()
  if (!unitId) return

  const { data: unit, error: unitError } = await supabase
    .from('units')
    .select('id, rent, tenant_id')
    .eq('id', unitId)
    .eq('landlord_id', user.id)
    .maybeSingle()

  if (unitError || !unit || !unit.tenant_id) {
    if (unitError) console.error('Failed to verify unit ownership:', unitError)
    return
  }

  const rawAmount = formData.get('amount')
  const amount = rawAmount ? Number(rawAmount) : Number(unit.rent)
  if (!Number.isFinite(amount) || amount <= 0) return

  const { data: latest } = await supabase
    .from('payments')
    .select('due_date')
    .eq('unit_id', unitId)
    .order('due_date', { ascending: false })
    .limit(1)
    .maybeSingle()

  const baseDateStr = latest?.due_date || getTodayISO()
  const nextDue = addMonthsToDate(baseDateStr, 1)

  const { error: insertError } = await supabase.from('payments').insert({
    unit_id: unitId,
    tenant_id: unit.tenant_id,
    amount,
    due_date: nextDue,
  })

  if (insertError) {
    console.error('Failed to generate next rent payment:', insertError)
    return
  }

  revalidatePath('/landlord')
  revalidatePath('/tenant')
}
