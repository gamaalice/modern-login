"use client"

import { useState, useEffect } from "react"
import { SimpleLoginForm } from "@/components/simple-login-form"

export default function LoginPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-jacarta via-middle-purple to-old-lavender flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <SimpleLoginForm />
      </div>
    </div>
  )
}
