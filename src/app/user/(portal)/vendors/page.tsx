import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default async function VendorsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const resolvedParams = await searchParams
  const categoryFilter = resolvedParams.category
  const supabase = await createClient()

  let query = supabase
    .from('vendors')
    .select(`
      id,
      category,
      contact,
      profiles ( name, email )
    `)
  
  if (categoryFilter && categoryFilter !== 'all') {
    query = query.eq('category', categoryFilter)
  }

  const { data: vendors } = await query

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Vendors</h1>
        
        <div className="flex gap-2 p-1 bg-muted rounded-md overflow-x-auto text-sm">
          <Link href="/user/vendors" className={`px-4 py-2 rounded-sm whitespace-nowrap ${!categoryFilter || categoryFilter === 'all' ? 'bg-background shadow-sm font-medium' : 'hover:bg-background/50'}`}>All</Link>
          <Link href="/user/vendors?category=catering" className={`px-4 py-2 rounded-sm whitespace-nowrap ${categoryFilter === 'catering' ? 'bg-background shadow-sm font-medium' : 'hover:bg-background/50'}`}>Catering</Link>
          <Link href="/user/vendors?category=florist" className={`px-4 py-2 rounded-sm whitespace-nowrap ${categoryFilter === 'florist' ? 'bg-background shadow-sm font-medium' : 'hover:bg-background/50'}`}>Florist</Link>
          <Link href="/user/vendors?category=decoration" className={`px-4 py-2 rounded-sm whitespace-nowrap ${categoryFilter === 'decoration' ? 'bg-background shadow-sm font-medium' : 'hover:bg-background/50'}`}>Decoration</Link>
          <Link href="/user/vendors?category=lighting" className={`px-4 py-2 rounded-sm whitespace-nowrap ${categoryFilter === 'lighting' ? 'bg-background shadow-sm font-medium' : 'hover:bg-background/50'}`}>Lighting</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors?.map((vendor: any) => (
          <Card key={vendor.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">{vendor.profiles?.name || 'Unnamed Vendor'}</CardTitle>
              <div className="inline-block px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold uppercase w-max tracking-wide">
                {vendor.category}
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground mb-1"><strong>Contact:</strong> {vendor.contact || vendor.profiles?.email}</p>
            </CardContent>
            <CardFooter>
              <Link href={`/user/products?vendorId=${vendor.id}`} className="w-full">
                <Button className="w-full">Shop Items</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
        {(!vendors || vendors.length === 0) && (
          <div className="col-span-full py-12 text-center text-muted-foreground bg-gray-50 rounded-lg border border-dashed">
            No vendors found for this category.
          </div>
        )}
      </div>
    </div>
  )
}
