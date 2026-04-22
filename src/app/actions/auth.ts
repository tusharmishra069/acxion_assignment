'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const returnTo = formData.get('returnTo') as string

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }

  const { data: { user } } = await supabase.auth.getUser()
  const role = user?.user_metadata?.role

  if (returnTo) {
    redirect(returnTo)
  }

  if (role === 'admin') redirect('/admin')
  if (role === 'vendor') redirect('/vendor')
  redirect('/user')
}

export async function signup(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const name = formData.get('name') as string
  const role = formData.get('role') as string
  const category = formData.get('category') as string // optional, for vendors

  const supabase = await createClient()

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        role,
        name,
        ...(category && { category }),
      },
    },
  })

  if (error) {
    return { error: error.message }
  }

  // Redirect to their respective home/dashboard after successful signup
  // Wait, signUp signs them in automatically if email verification is off.
  if (role === 'vendor') redirect('/vendor')
  redirect('/user')
}

export async function signout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
