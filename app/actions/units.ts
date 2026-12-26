'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createUnit(formData: FormData): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()
  const role = profile?.role ?? user.user_metadata?.role
  if (role !== 'landlord') return

  const label = String(formData.get('label') || '').trim()
  const rent = Number(formData.get('rent') || 0)
  const depositRaw = formData.get('deposit')
  const deposit = depositRaw !== null && String(depositRaw).trim() !== '' ? Number(depositRaw) : 0

  if (!label || !Number.isFinite(rent) || rent <= 0) return
  if (!Number.isFinite(deposit) || deposit < 0) return

  const { error } = await supabase.from('units').insert({
    landlord_id: user.id,
    label,
    rent,
    deposit,
  })

  if (error) {
    console.error('Failed to create unit:', error)
    return
  }

  revalidatePath('/landlord')
}
