'use client'

import { useState } from 'react'
import { AuthForm } from '@/components/auth/AuthForm'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import Link from 'next/link'

export default function SignupPage() {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'vendor' | 'user'>('user')

  const roleConfig = {
    user: {
      title: 'User Sign Up',
      description: 'Create an account to order from vendors.'
    },
    vendor: {
      title: 'Vendor Sign Up',
      description: 'Create an account to manage your services and connect with customers.'
    },
    admin: {
      title: 'Administrator Sign Up',
      description: 'Create an administrator account to manage the platform.'
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto p-4">
        <div className="mb-4">
          <Link href="/" className="text-sm text-white/60 hover:text-white transition-colors">← Back to Home</Link>
        </div>
        
        <div className="w-full max-w-md mx-auto mt-12 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Select Role</label>
            <Select value={selectedRole} onValueChange={(value: any) => setSelectedRole(value)}>
              <SelectTrigger className="border-2 border-white/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">User (Event Planner)</SelectItem>
                <SelectItem value="vendor">Vendor (Service Provider)</SelectItem>
                <SelectItem value="admin">Administrator</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <AuthForm 
          mode="signup" 
          role={selectedRole} 
          title={roleConfig[selectedRole].title}
          description={roleConfig[selectedRole].description}
        />
        <div className="text-center mt-4">
          <p className="text-sm text-white/60">
            Already have an account? <Link href="/login" className="text-white hover:text-white/80 transition-colors font-medium">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
