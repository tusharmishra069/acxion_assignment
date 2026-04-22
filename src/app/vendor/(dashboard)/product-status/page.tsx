import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default async function ProductStatus() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // To find orders for this vendor, we need to join orders with order_items with products
  // Supabase syntax for nested joins
  const { data: orderItems } = await supabase
    .from('order_items')
    .select(`
      id,
      quantity,
      unit_price,
      orders (
        id,
        name,
        email,
        address,
        status,
        created_at
      ),
      products!inner (
        id,
        name,
        vendor_id
      )
    `)
    .eq('products.vendor_id', user?.id)
    .order('created_at', { referencedTable: 'orders', ascending: false })

  // Extract unique orders from the orderItems
  const uniqueOrdersMap = new Map()

  if (orderItems) {
    orderItems.forEach((item: any) => {
      if (item.orders && !uniqueOrdersMap.has(item.orders.id)) {
        uniqueOrdersMap.set(item.orders.id, item.orders)
      }
    })
  }

  const orders = Array.from(uniqueOrdersMap.values())

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product / Order Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-4 font-semibold text-sm">Customer Name</th>
                <th className="py-3 px-4 font-semibold text-sm">E-Mail</th>
                <th className="py-3 px-4 font-semibold text-sm">Address</th>
                <th className="py-3 px-4 font-semibold text-sm">Status</th>
                <th className="py-3 px-4 font-semibold text-sm text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b last:border-0 hover:bg-slate-50">
                  <td className="py-3 px-4 font-medium">{order.name}</td>
                  <td className="py-3 px-4">{order.email}</td>
                  <td className="py-3 px-4">{order.address}</td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold uppercase">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right flex justify-end gap-2">
                    <Link href={`/vendor/update/${order.id}`}>
                      <Button variant="outline" size="sm">Update</Button>
                    </Link>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-muted-foreground">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
