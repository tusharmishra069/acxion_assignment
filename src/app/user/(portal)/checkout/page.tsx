import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { placeOrder } from '@/app/actions/checkout'

export default async function CheckoutPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: cartItems } = await supabase
    .from('cart_items')
    .select('*, products(*)')
    .eq('user_id', user?.id)

  const grandTotal = cartItems?.reduce((total: number, item: any) => {
    return total + (item.quantity * (item.products?.price || 0))
  }, 0) || 0

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
        </CardHeader>
        <form action={placeOrder}>
          <CardContent className="space-y-6">
            <div className="p-4 bg-primary/10 text-primary font-bold text-center rounded-lg text-lg">
              Grand Total: Rs {grandTotal.toFixed(2)}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Delivery Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pin_code">Pin Code</Label>
                  <Input id="pin_code" name="pin_code" type="number" required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" name="state" required />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Payment Details</h3>
              <div className="space-y-2 md:w-1/2">
                <Label htmlFor="payment_method">Payment Method</Label>
                <Select name="payment_method" required defaultValue="cash">
                  <SelectTrigger>
                    <SelectValue placeholder="Select Payment Method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash on Delivery</SelectItem>
                    <SelectItem value="upi">UPI</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full text-lg h-12" disabled={!cartItems || cartItems.length === 0}>
              Place Order Now
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
