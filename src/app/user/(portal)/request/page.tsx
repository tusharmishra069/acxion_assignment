import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { submitRequest } from '@/app/actions/request'

export default async function RequestItemPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch Vendors to select from
  const { data: vendors } = await supabase
    .from('vendors')
    .select('id, category, profiles(name)')

  // Fetch past requests
  const { data: requests } = await supabase
    .from('item_requests')
    .select('*, vendors(profiles(name))')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Request Custom Item</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={submitRequest} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="vendorId">Select Vendor</Label>
                <Select name="vendorId" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a vendor..." />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors?.map((v: any) => (
                      <SelectItem key={v.id} value={v.id}>
                        {v.profiles?.name} ({v.category})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Item Description</Label>
                <Input id="description" name="description" required placeholder="Ex: Need a 3-tier chocolate cake" />
              </div>

              <Button type="submit" className="w-full">Submit Request</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Your Past Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {requests?.map((req: any) => (
                <div key={req.id} className="p-3 border rounded-md bg-muted/50">
                  <p className="font-semibold">{req.description}</p>
                  <p className="text-sm text-muted-foreground mt-1">Requested from: {req.vendors?.profiles?.name}</p>
                  <p className="text-xs text-muted-foreground mt-2">{new Date(req.created_at).toLocaleDateString()}</p>
                </div>
              ))}
              {(!requests || requests.length === 0) && (
                <p className="text-muted-foreground text-sm">You haven't made any requests yet.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
