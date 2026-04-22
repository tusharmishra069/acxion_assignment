'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addToCart(formData: FormData) {
  const productId = formData.get('productId') as string
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user || user.user_metadata?.role !== 'user') {
    return console.error('Unauthorized')
  }

  const { data: existingItem } = await supabase
    .from('cart_items')
    .select('*')
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .single()

  let error
  if (existingItem) {
    const { error: updateError } = await supabase
      .from('cart_items')
      .update({ quantity: existingItem.quantity + 1 })
      .eq('id', existingItem.id)
    error = updateError
  } else {
    const { error: insertError } = await supabase
      .from('cart_items')
      .insert({
        user_id: user.id,
        product_id: productId,
        quantity: 1
      })
    error = insertError
  }

  if (error) return console.error(error.message)

  revalidatePath('/user')
  redirect('/user/cart')
}

export async function updateCartQuantity(cartItemId: string, action: 'increment' | 'decrement') {

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return console.error('Unauthorized')

  const { data: cartItem } = await supabase
    .from('cart_items')
    .select('quantity')
    .eq('id', cartItemId)
    .eq('user_id', user.id)
    .single()

  if (!cartItem) return console.error('Item not found')

  let newQuantity = cartItem.quantity
  if (action === 'increment') newQuantity++
  else if (action === 'decrement') newQuantity--

  if (newQuantity <= 0) {
    await supabase.from('cart_items').delete().eq('id', cartItemId)
  } else {
    await supabase.from('cart_items').update({ quantity: newQuantity }).eq('id', cartItemId)
  }

  revalidatePath('/user/cart')
}

export async function removeCartItem(formData: FormData) {
  const cartItemId = formData.get('cartItemId') as string
  const supabase = await createClient()
  await supabase.from('cart_items').delete().eq('id', cartItemId)
  revalidatePath('/user/cart')
}

export async function clearCart() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    await supabase.from('cart_items').delete().eq('user_id', user.id)
  }
  revalidatePath('/user/cart')
}
