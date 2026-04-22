import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { addToCart } from '@/app/actions/user'
import Image from 'next/image'
import Link from 'next/link'

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ vendorId?: string }> }) {
  const resolvedParams = await searchParams
  const vendorId = resolvedParams.vendorId
  const supabase = await createClient()

  if (!vendorId) {
    return <div className="text-center py-12">Vendor ID not provided. <Link href="/user/vendors" className="text-blue-500">Go back</Link></div>
  }

  // Fetch Vendor Profile 
  const { data: vendorData } = await supabase
    .from('vendors')
    .select('*, profiles(name)')
    .eq('id', vendorId)
    .single()

  // Fetch products
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('vendor_id', vendorId)

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <Link href="/user/vendors" className="text-sm text-muted-foreground hover:underline">← Back to Vendors</Link>
      </div>

      <h1 className="text-3xl font-bold tracking-tight">Products — {(vendorData as any)?.profiles?.name || 'Vendor'}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products?.map((product: any) => (
          <Card key={product.id} className="flex flex-col overflow-hidden">
            <div className="relative w-full aspect-square bg-gray-100 flex items-center justify-center">
              {product.image_url ? (
                <Image 
                  src={product.image_url} 
                  alt={product.name} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="text-gray-400 font-medium">No Image</div>
              )}
            </div>
            <CardHeader className="p-4 flex-1">
              <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
              <p className="text-lg font-bold text-primary">Rs {product.price}</p>
            </CardHeader>
            <CardFooter className="p-4 pt-0">
              <form action={addToCart} className="w-full">
                <input type="hidden" name="productId" value={product.id} />
                <Button type="submit" className="w-full">Add to Cart</Button>
              </form>
            </CardFooter>
          </Card>
        ))}
        {(!products || products.length === 0) && (
          <div className="col-span-full py-12 text-center text-muted-foreground bg-gray-50 rounded-lg border border-dashed">
            This vendor hasn't added any products yet.
          </div>
        )}
      </div>
    </div>
  )
}
