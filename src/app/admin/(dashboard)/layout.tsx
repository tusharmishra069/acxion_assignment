import { signout } from '@/app/actions/auth'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <header className="bg-black border-b border-white/10 sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-lg text-white">Admin Control Panel</div>
          <nav className="hidden md:flex gap-6">
            <Link href="/admin" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Dashboard</Link>
            <Link href="/admin/users" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Maintain Users</Link>
            <Link href="/admin/vendors" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Maintain Vendors</Link>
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
