'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function placeOrder(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return console.error('Unauthorized')

  // 1. Calculate Grand Total from Cart
  const { data: cartItems } = await supabase
    .from('cart_items')
    .select('*, products(*)')
    .eq('user_id', user.id)

  if (!cartItems || cartItems.length === 0) return console.error('Your cart is empty')

  const grandTotal = cartItems.reduce((t: number, i: any) => t + (i.quantity * (i.products?.price || 0)), 0)

  // 2. Create the Order
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const address = formData.get('address') as string
  const city = formData.get('city') as string
  const state = formData.get('state') as string
  const pin_code = formData.get('pin_code') as string
  const phone = formData.get('phone') as string
  const payment_method = formData.get('payment_method') as string

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: user.id,
      total_amount: grandTotal,
      name, email, address, city, state, pin_code, phone,
      payment_method,
      status: 'received'
    })
    .select()
    .single()

  if (orderError) return console.error(orderError.message)

  // 3. Create Order Items
  const orderItemsData = cartItems.map((item: any) => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    unit_price: item.products.price
  }))

  const { error: itemsError } = await supabase.from('order_items').insert(orderItemsData)
  if (itemsError) return console.error(itemsError.message)

  // 4. Clear Cart
  await supabase.from('cart_items').delete().eq('user_id', user.id)

  // 5. Redirect to success page
  redirect(`/user/success?orderId=${order.id}`)
}
