import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/server'

export default async function UserDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const categories = [
    { title: 'Catering', id: 'catering', desc: 'Find the best food for your guests.' },
    { title: 'Florist', id: 'florist', desc: 'Beautiful floral arrangements.' },
    { title: 'Decoration', id: 'decoration', desc: 'Set the perfect mood.' },
    { title: 'Lighting', id: 'lighting', desc: 'Illuminate your event.' },
  ]

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-white">WELCOME USER</h1>
      <p className="text-lg text-white/70 max-w-2xl">
        Start planning your perfect event. Browse vendors by category below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {categories.map(cat => (
          <Link href={`/user/vendors?category=${cat.id}`} key={cat.id} className="group">
            <Card className="h-full transition-all group-hover:shadow-md group-hover:border-white/30 bg-white/5 border-white/10 text-white">
              <CardHeader>
                <CardTitle className="text-white group-hover:text-white/80 transition-colors">{cat.title}</CardTitle>
                <CardDescription className="text-white/60">{cat.desc}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
