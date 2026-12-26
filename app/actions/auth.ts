'use server'

import { createClient } from '@/lib/supabase/server'
import { roleHomePath, safeNextPath } from '@/lib/utils'
import { redirect } from 'next/navigation'

export type AuthActionResult = {
  error?: string
  message?: string
}

export async function signUp(formData: FormData): Promise<AuthActionResult> {
  const supabase = await createClient()
  const name = String(formData.get('name') || '').trim()
  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '')
  const role = String(formData.get('role') || '')
  const rawNext = String(formData.get('next') || '').trim()

  if (!name || !email || !password || !['landlord', 'tenant'].includes(role)) {
    return { error: 'All fields are required.' }
  }

  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters.' }
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name, role },
    },
  })

  if (error) return { error: error.message }
  if (!data.user) return { error: 'Signup failed.' }

  if (!data.session) {
    return {
      message: 'Account created! Please check your email to confirm your account, then sign in.',
    }
  }

  const defaultTarget = roleHomePath(role)
  const target = rawNext && rawNext !== '/' ? safeNextPath(rawNext, defaultTarget) : defaultTarget
  redirect(target)
}

export async function signIn(formData: FormData): Promise<AuthActionResult> {
  const supabase = await createClient()
  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '')
  const rawNext = String(formData.get('next') || '').trim()

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { error: error.message }

  let role: string | undefined = data.user?.user_metadata?.role
  if (data.user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .maybeSingle()
    if (profile?.role) {
      role = profile.role
    }
  }

  const defaultTarget = roleHomePath(role)
  const target = rawNext && rawNext !== '/' ? safeNextPath(rawNext, defaultTarget) : defaultTarget
  redirect(target)
}

export async function signOut(): Promise<void> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
