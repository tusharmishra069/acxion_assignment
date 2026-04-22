import { redirect } from 'next/navigation'

export default function UpdateDefaultPage() {
  // If user clicks "Update Order Status" in nav, redirect them to product-status
  // to select an order to update.
  redirect('/vendor/product-status')
}
