'use client'

import { useEffect, useState, useCallback } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

const statusColor: Record<string, string> = {
  'received':        'bg-blue-100 text-blue-800',
  'ready':           'bg-yellow-100 text-yellow-800',
  'out for delivery':'bg-green-100 text-green-800',
  'delivered':       'bg-gray-100 text-gray-700',
}

export default function OrderStatus() {
  const [orders, setOrders]   = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchOrders = useCallback(async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setLoading(false); return }

    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (data) setOrders(data)
    setLastUpdated(new Date())
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchOrders()
    // Auto-refresh every 10 seconds (simulates live updates)
    const interval = setInterval(fetchOrders, 10000)
    return () => clearInterval(interval)
  }, [fetchOrders])

  if (loading) return (
    <div className="p-12 text-center text-muted-foreground">Loading orders...</div>
  )

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Your Order Status</CardTitle>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs text-muted-foreground">
              Updated: {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <Button variant="outline" size="sm" onClick={fetchOrders}>
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-4 font-semibold text-sm">Order ID</th>
                <th className="py-3 px-4 font-semibold text-sm">Date</th>
                <th className="py-3 px-4 font-semibold text-sm">Total</th>
                <th className="py-3 px-4 font-semibold text-sm">Delivery Address</th>
                <th className="py-3 px-4 font-semibold text-sm text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-medium font-mono text-xs">{order.id.slice(0, 8)}</td>
                  <td className="py-3 px-4 text-sm">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="py-3 px-4">Rs {order.total_amount}</td>
                  <td className="py-3 px-4 text-sm max-w-[200px] truncate" title={order.address}>{order.address}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase ${statusColor[order.status] ?? 'bg-gray-100 text-gray-600'}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-muted-foreground">
                    You haven&apos;t placed any orders yet.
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
