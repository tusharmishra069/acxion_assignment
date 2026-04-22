'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addProduct(formData: FormData) {
  const name = formData.get('name') as string
  const price = formData.get('price') as string
  const file = formData.get('image') as File | null

  const supabase = await createClient()

  // 1. Get the current user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || user.user_metadata?.role !== 'vendor') {
    return { error: 'Unauthorized: Only vendors can add products.' }
  }

  const vendorId = user.id

  let imageUrl = null

  // 2. Upload the image to Supabase Storage if a file was provided
  if (file && file.size > 0) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${vendorId}-${Date.now()}.${fileExt}`
    const { error: uploadError, data: uploadData } = await supabase.storage
      .from('product-images')
      .upload(fileName, file)

    if (uploadError) {
      require('fs').writeFileSync('insert_error.log', 'Upload Error: ' + uploadError.message + JSON.stringify(uploadError))
      return console.error(`Image upload failed: ${uploadError.message}`)
    }

    // Get the public URL for the uploaded image
    const { data: publicUrlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName)
      
    imageUrl = publicUrlData.publicUrl
  }

  // 3. Insert the product into the products table
  const { error: insertError } = await supabase
    .from('products')
    .insert({
      vendor_id: vendorId,
      name,
      price: parseFloat(price),
      image_url: imageUrl,
    })

  if (insertError) {
    require('fs').writeFileSync('insert_error.log', 'Insert Error: ' + insertError.message + JSON.stringify(insertError))
    return console.error(`Failed to add product: ${insertError.message}`)
  }

  revalidatePath('/vendor/items')
  return { success: true }
}

export async function deleteProduct(productId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user || user.user_metadata?.role !== 'vendor') {
    return { error: 'Unauthorized' }
  }

  // Row Level Security should be used, but we'll double check vendor ownership as well
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', productId)
    .eq('vendor_id', user.id)

  if (error) {
    return { error: `Failed to delete product: ${error.message}` }
  }

  revalidatePath('/vendor/items')
  return { success: true }
}
