import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ orderId?: string }> }) {
  const resolvedParams = await searchParams
  const orderId = resolvedParams.orderId
  const supabase = await createClient()

  if (!orderId) {
    return <div className="text-center py-12">Invalid Order.</div>
  }

  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single()

  if (!order) {
    return <div className="text-center py-12">Order not found.</div>
  }

  return (
    <div className="max-w-xl mx-auto mt-12">
      <Card className="text-center border-green-200">
        <CardHeader className="bg-green-50 rounded-t-lg pb-8">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold">
            ✓
          </div>
          <CardTitle className="text-3xl text-green-800">THANK YOU</CardTitle>
          <p className="text-green-700">Your order has been placed successfully!</p>
        </CardHeader>
        <CardContent className="text-left mt-6 space-y-4">
          <div className="bg-muted p-4 rounded-md">
            <h3 className="font-bold border-b pb-2 mb-2 text-lg">Order Details</h3>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              <span className="text-muted-foreground">Order ID:</span> <span className="font-medium text-right">{order.id.slice(0, 8).toUpperCase()}</span>
              <span className="text-muted-foreground">Total Amount:</span> <span className="font-bold text-right text-primary">Rs {order.total_amount}</span>
              <span className="text-muted-foreground">Payment Method:</span> <span className="font-medium text-right uppercase">{order.payment_method}</span>
            </div>
          </div>
          
          <div className="text-sm border p-4 rounded-md">
            <h3 className="font-bold mb-2">Delivery Information</h3>
            <p className="mb-1"><strong>{order.name}</strong> ({order.phone})</p>
            <p className="mb-1">{order.email}</p>
            <p className="text-muted-foreground">
              {order.address}, {order.city}<br />
              {order.state} - {order.pin_code}
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center pt-4 pb-8">
          <Link href="/user">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
