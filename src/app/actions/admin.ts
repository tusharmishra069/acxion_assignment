'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function upsertMembership(formData: FormData) {
  const entityId = formData.get('entityId') as string
  const entityType = formData.get('entityType') as 'user' | 'vendor'
  const duration = formData.get('duration') as '6_months' | '1_year' | '2_years'
  const status = formData.get('status') as string

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user || user.user_metadata?.role !== 'admin') {
    return console.error('Unauthorized')
  }

  // Calculate dates based on duration
  const start_date = new Date()
  const end_date = new Date()
  
  if (duration === '6_months') end_date.setMonth(end_date.getMonth() + 6)
  else if (duration === '1_year') end_date.setFullYear(end_date.getFullYear() + 1)
  else if (duration === '2_years') end_date.setFullYear(end_date.getFullYear() + 2)

  // Check if they already have a membership
  const { data: existing } = await supabase
    .from('memberships')
    .select('id')
    .eq('entity_id', entityId)
    .single()

  let error
  if (existing) {
    const { error: updateError } = await supabase
      .from('memberships')
      .update({ duration, start_date: start_date.toISOString(), end_date: end_date.toISOString(), status })
      .eq('id', existing.id)
    error = updateError
  } else {
    const { error: insertError } = await supabase
      .from('memberships')
      .insert({
        entity_id: entityId,
        entity_type: entityType,
        duration,
        start_date: start_date.toISOString(),
        end_date: end_date.toISOString(),
        status
      })
    error = insertError
  }

  if (error) return console.error(error.message)
  
  if (entityType === 'vendor') revalidatePath('/admin/vendors')
  else revalidatePath('/admin/users')
}
