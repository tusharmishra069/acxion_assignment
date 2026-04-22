import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { updateOrderStatus } from '@/app/actions/order'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function UpdateOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const orderId = resolvedParams.id
  const supabase = await createClient()
  
  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single()

  if (!order) {
    notFound()
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <Card>
        <CardHeader>
          <CardTitle>Update Order Status</CardTitle>
        </CardHeader>
        <form action={updateOrderStatus}>
          <input type="hidden" name="orderId" value={order.id} />
          <CardContent className="space-y-4">
            <div className="p-3 bg-muted rounded-md text-sm mb-4">
              <p><strong>Order ID:</strong> {order.id}</p>
              <p><strong>Customer:</strong> {order.name} ({order.email})</p>
              <p><strong>Current Status:</strong> {order.status}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input type="radio" id="received" name="status" value="received" required defaultChecked={order.status === 'received'} />
                <label htmlFor="received">Received</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="radio" id="ready" name="status" value="ready" required defaultChecked={order.status === 'ready'} />
                <label htmlFor="ready">Ready for Shipping</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="radio" id="out" name="status" value="out for delivery" required defaultChecked={order.status === 'out for delivery'} />
                <label htmlFor="out">Out for Delivery</label>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Link href="/vendor/product-status">
              <Button variant="outline" type="button">Cancel</Button>
            </Link>
            <Button type="submit">Update Status</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
