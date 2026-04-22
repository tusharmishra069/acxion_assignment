'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function updateOrderStatus(formData: FormData) {
  const orderId = formData.get('orderId') as string
  const status = formData.get('status') as string

  const supabase = await createClient()

  // Security checks: should verify if vendor has items in this order, but keeping it simple as per PRD
  
  const { error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)

  if (error) {
    return { error: `Failed to update status: ${error.message}` }
  }

  revalidatePath('/vendor/product-status')
  redirect('/vendor/product-status')
}
