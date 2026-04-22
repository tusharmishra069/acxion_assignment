'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { login, signup } from '@/app/actions/auth'

type Props = {
  mode: 'login' | 'signup'
  role: 'admin' | 'vendor' | 'user'
  title: string
  description?: string
  returnTo?: string
}

export function AuthForm({ mode, role, title, description, returnTo }: Props) {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    formData.append('role', role)
    if (returnTo) formData.append('returnTo', returnTo)

    let res
    if (mode === 'login') {
      res = await login(formData)
    } else {
      res = await signup(formData)
    }

    if (res?.error) {
      setError(res.error)
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto mt-12 bg-card border-2 border-white/20">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <form action={handleSubmit}>
        <CardContent className="space-y-4">
          {error && <div className="p-3 text-sm text-red-500 bg-red-100/10 rounded-md border border-red-500/30">{error}</div>}

          {mode === 'signup' && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" required placeholder="John Doe" />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email or User ID</Label>
            <Input id="email" name="email" type="email" required placeholder="name@example.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required placeholder="••••••••" />
          </div>

          {mode === 'signup' && role === 'vendor' && (
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select name="category" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="catering">Catering</SelectItem>
                  <SelectItem value="florist">Florist</SelectItem>
                  <SelectItem value="decoration">Decoration</SelectItem>
                  <SelectItem value="lighting">Lighting</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Sign Up'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
