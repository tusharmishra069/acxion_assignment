import { AuthForm } from '@/components/auth/AuthForm'
import Link from 'next/link'

export default function VendorSignup() {
  return (
    <div className="container mx-auto p-4">
      <div className="mb-4">
        <Link href="/vendor/login" className="text-sm text-blue-500 hover:underline">← Back to Login</Link>
      </div>
      <AuthForm 
        mode="signup" 
        role="vendor" 
        title="Vendor Sign Up" 
        description="Create your vendor account to start selling." 
      />
      <div className="text-center mt-4">
        <p className="text-sm text-muted-foreground">
          Already have an account? <Link href="/vendor/login" className="text-blue-500 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  )
}
