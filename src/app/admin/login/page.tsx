import { AuthForm } from '@/components/auth/AuthForm'
import Link from 'next/link'

export default function AdminLogin() {
  return (
    <div className="container mx-auto p-4">
      <div className="mb-4">
        <Link href="/" className="text-sm text-blue-500 hover:underline">← Back to Home</Link>
      </div>
      <AuthForm 
        mode="login" 
        role="admin" 
        title="Admin Login" 
        description="Login to the platform operator dashboard." 
      />
    </div>
  )
}
