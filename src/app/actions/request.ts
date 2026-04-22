'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitRequest(formData: FormData) {
  const description = formData.get('description') as string
  const vendorId = formData.get('vendorId') as string

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase.from('item_requests').insert({
    user_id: user.id,
    vendor_id: vendorId,
    description
  })

  if (error) return { error: error.message }
  revalidatePath('/user/request')
  return { success: true }
}
