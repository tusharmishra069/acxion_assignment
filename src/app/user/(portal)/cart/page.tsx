import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { updateCartQuantity, removeCartItem, clearCart } from '@/app/actions/user'
import Link from 'next/link'
import Image from 'next/image'

export default async function CartPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch Cart Items with joined products
  const { data: cartItems } = await supabase
    .from('cart_items')
    .select('*, products(*)')
    .eq('user_id', user?.id)

  const grandTotal = cartItems?.reduce((total: number, item: any) => {
    return total + (item.quantity * (item.products?.price || 0))
  }, 0) || 0

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Shopping Cart</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-4 font-semibold text-sm">Image</th>
                <th className="py-3 px-4 font-semibold text-sm">Name</th>
                <th className="py-3 px-4 font-semibold text-sm">Price</th>
                <th className="py-3 px-4 font-semibold text-sm">Quantity</th>
                <th className="py-3 px-4 font-semibold text-sm">Total Price</th>
                <th className="py-3 px-4 font-semibold text-sm text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems?.map((item: any) => (
                <tr key={item.id} className="border-b last:border-0 hover:bg-slate-50">
                  <td className="py-3 px-4">
                    {item.products?.image_url ? (
                      <div className="relative w-12 h-12 rounded overflow-hidden">
                        <Image src={item.products.image_url} alt={item.products?.name} fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-400">No Img</div>
                    )}
                  </td>
                  <td className="py-3 px-4 font-medium">{item.products?.name}</td>
                  <td className="py-3 px-4 text-muted-foreground">Rs {item.products?.price}</td>
                  <td className="py-3 px-4">
                    <form className="flex items-center gap-2">
                       <button formAction={updateCartQuantity.bind(null, item.id, 'decrement')} className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded text-xl leading-none hover:bg-gray-300">-</button>
                       <span className="w-6 text-center">{item.quantity}</span>
                       <button formAction={updateCartQuantity.bind(null, item.id, 'increment')} className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded text-xl leading-none hover:bg-gray-300">+</button>
                    </form>
                  </td>
                  <td className="py-3 px-4 font-bold">Rs {(item.quantity * item.products?.price).toFixed(2)}</td>
                  <td className="py-3 px-4 text-right">
                    <form action={removeCartItem}>
                      <input type="hidden" name="cartItemId" value={item.id} />
                      <Button variant="ghost" className="text-red-500 hover:text-red-700 hover:bg-red-50" size="sm" type="submit">Remove</Button>
                    </form>
                  </td>
                </tr>
              ))}
              {(!cartItems || cartItems.length === 0) && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-muted-foreground">
                    Your cart is currently empty.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-muted/50 py-4 mt-4 rounded-b-lg">
        <div className="text-xl font-bold">
          Grand Total: Rs {grandTotal.toFixed(2)}
        </div>
        <div className="flex gap-4">
          <form action={clearCart}>
             <Button variant="destructive" type="submit" disabled={!cartItems || cartItems.length === 0}>Delete All</Button>
          </form>
          <Link href="/user/checkout">
            <Button disabled={!cartItems || cartItems.length === 0}>Proceed to Checkout</Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
