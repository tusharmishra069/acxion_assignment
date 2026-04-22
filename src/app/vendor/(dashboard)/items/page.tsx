import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { addProduct, deleteProduct } from '@/app/actions/vendor'
import Image from 'next/image'

export default async function VendorItems() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch products for this vendor
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('vendor_id', user?.id)
    .order('created_at', { ascending: false })

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Add Product Form */}
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Add New Item</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={addProduct} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" name="name" required placeholder="Ex: Crystal Chandelier" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Product Price (Rs/-)</Label>
                <Input id="price" name="price" type="number" step="0.01" required placeholder="100.00" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">Product Image</Label>
                <Input id="image" name="image" type="file" accept="image/*" />
              </div>
              <Button type="submit" className="w-full">Add Product</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Product Table */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b">
                    <th className="py-3 px-4 font-semibold text-sm">Image</th>
                    <th className="py-3 px-4 font-semibold text-sm">Name</th>
                    <th className="py-3 px-4 font-semibold text-sm">Price</th>
                    <th className="py-3 px-4 font-semibold text-sm text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {products?.map((product) => (
                    <tr key={product.id} className="border-b last:border-0 hover:bg-slate-50">
                      <td className="py-3 px-4">
                        {product.image_url ? (
                          <div className="relative w-12 h-12 rounded overflow-hidden">
                            <Image 
                              src={product.image_url} 
                              alt={product.name} 
                              fill 
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-400">No Img</div>
                        )}
                      </td>
                      <td className="py-3 px-4 font-medium">{product.name}</td>
                      <td className="py-3 px-4">Rs {product.price}</td>
                      <td className="py-3 px-4 text-right">
                        <form action={async () => {
                          'use server'
                          await deleteProduct(product.id)
                        }}>
                          <Button variant="destructive" size="sm" type="submit">Delete</Button>
                        </form>
                      </td>
                    </tr>
                  ))}
                  {(!products || products.length === 0) && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-muted-foreground">
                        No items found. Add your first product!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
