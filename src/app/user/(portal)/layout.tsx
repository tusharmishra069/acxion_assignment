import { signout } from '@/app/actions/auth'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <header className="bg-black border-b border-white/10 sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-lg text-white">
            <Link href="/user">Event Planner Portal</Link>
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            <Link href="/user/vendors" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Vendors</Link>
            <Link href="/user/request" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Guest List / Requests</Link>
            <Link href="/user/orders" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Order Status</Link>
            <Link href="/user/cart" className="relative text-sm font-medium text-white/70 hover:text-white transition-colors flex items-center gap-1">
              <ShoppingCart className="w-4 h-4" /> Cart
            </Link>
          </nav>
          <form action={signout}>
            <Button variant="outline" size="sm" type="submit" className="border-white/20 text-white hover:bg-white/10">Log Out</Button>
          </form>
        </div>
      </header>
      <main className="flex-1 container mx-auto p-4 md:p-8">
        {children}
      </main>
    </div>
  )
}
