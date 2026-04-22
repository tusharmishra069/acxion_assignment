import { AuthForm } from '@/components/auth/AuthForm'
import Link from 'next/link'

export default function VendorLogin() {
  return (
    <div className="container mx-auto p-4">
      <div className="mb-4">
        <Link href="/" className="text-sm text-blue-500 hover:underline">← Back to Home</Link>
      </div>
      <AuthForm 
        mode="login" 
        role="vendor" 
        title="Vendor Login" 
        description="Login to manage your items and sales." 
      />
      <div className="text-center mt-4">
        <p className="text-sm text-muted-foreground">
          Don't have a vendor account? <Link href="/vendor/signup" className="text-blue-500 hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
