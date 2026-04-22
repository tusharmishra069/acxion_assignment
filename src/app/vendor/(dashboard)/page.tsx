import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

export default async function VendorDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Welcome, {user?.user_metadata?.name || 'Vendor'}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <a href="/vendor/items" className="text-blue-500 hover:underline">Add New Item</a>
            <a href="/vendor/update" className="text-blue-500 hover:underline">Transactions & Update Order</a>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
