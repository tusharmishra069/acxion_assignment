import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { upsertMembership } from '@/app/actions/admin'

export default async function AdminVendors() {
  const supabase = await createClient()

  // Fetch all vendor profiles
  const { data: vendors } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'vendor')
    .order('created_at', { ascending: false })

  // Fetch vendor category info separately
  const { data: vendorDetails } = await supabase
    .from('vendors')
    .select('id, category')

  // Fetch all memberships for vendors
  const { data: memberships } = await supabase
    .from('memberships')
    .select('*')
    .eq('entity_type', 'vendor')

  // Build lookup maps
  const categoryMap: Record<string, string> = {}
  vendorDetails?.forEach((v) => { categoryMap[v.id] = v.category })

  const membershipMap: Record<string, any> = {}
  memberships?.forEach((m) => { membershipMap[m.entity_id] = m })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Maintain Vendors &amp; Memberships</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="py-3 px-4 font-semibold text-sm">Vendor Name &amp; Email</th>
                <th className="py-3 px-4 font-semibold text-sm">Category</th>
                <th className="py-3 px-4 font-semibold text-sm">Membership Status</th>
                <th className="py-3 px-4 font-semibold text-sm">Manage Membership</th>
              </tr>
            </thead>
            <tbody>
              {vendors?.map((v: any) => {
                const membership = membershipMap[v.id]
                const category = categoryMap[v.id] || 'Unknown'
                return (
                  <tr key={v.id} className="border-b last:border-0 hover:bg-slate-50">
                    <td className="py-3 px-4">
                      <div className="font-medium">{v.name}</div>
                      <div className="text-xs text-muted-foreground">{v.email}</div>
                    </td>
                    <td className="py-3 px-4 text-sm capitalize">{category}</td>
                    <td className="py-3 px-4">
                      {membership ? (
                        <div className="text-xs">
                          <span className={`px-2 py-1 rounded inline-block mb-1 font-bold ${membership.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {membership.status.toUpperCase()}
                          </span>
                          <div className="text-muted-foreground mt-1">Exp: {new Date(membership.end_date).toLocaleDateString()}</div>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-xs font-medium">None</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <form action={upsertMembership} className="flex flex-col sm:flex-row gap-2 max-w-xs">
                        <input type="hidden" name="entityId" value={v.id} />
                        <input type="hidden" name="entityType" value="vendor" />
                        <Select name="duration" defaultValue={membership?.duration || '1_year'}>
                          <SelectTrigger className="w-full sm:w-[130px] h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="6_months">6 Months</SelectItem>
                            <SelectItem value="1_year">1 Year</SelectItem>
                            <SelectItem value="2_years">2 Years</SelectItem>
                          </SelectContent>
                        </Select>

                        <Select name="status" defaultValue={membership?.status || 'active'}>
                          <SelectTrigger className="w-full sm:w-[120px] h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button size="sm" type="submit" className="h-8 text-xs whitespace-nowrap">
                          Save
                        </Button>
                      </form>
                    </td>
                  </tr>
                )
              })}
              {(!vendors || vendors.length === 0) && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-muted-foreground">No vendors found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
