"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Eye, EyeOff, Mail, Lock, Check, X, Github, Chrome, Apple } from "lucide-react"
import { cn } from "@/lib/utils"

export function LoginForm() {
  const [step, setStep] = useState<"email" | "password">("email")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [emailValid, setEmailValid] = useState<boolean | null>(null)
  const [passwordValid, setPasswordValid] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Real-time email validation
  useEffect(() => {
    if (email.length === 0) {
      setEmailValid(null)
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    setEmailValid(emailRegex.test(email))
  }, [email])

  // Real-time password validation
  useEffect(() => {
    if (password.length === 0) {
      setPasswordValid(null)
      return
    }
    setPasswordValid(password.length >= 6)
  }, [password])

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (emailValid) {
      setStep("password")
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!emailValid || !passwordValid) return

    setIsLoading(true)
    // Simulate login process
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)

    // Here you would handle actual authentication
    console.log("Login attempt:", { email, password })
  }

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`)
    // Handle social login
  }

  if (!mounted) {
    return null
  }

  return (
    <Card className="w-full backdrop-blur-sm bg-card/80 border-border/50 shadow-2xl animate-fade-in-up">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-playfair font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
          Welcome Back
        </CardTitle>
        <CardDescription className="text-base">
          {step === "email" ? "Enter your email to continue" : "Enter your password to sign in"}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {step === "email" ? (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={cn(
                    "pl-10 pr-10 transition-all duration-200",
                    emailValid === true && "border-green-500 focus:border-green-500",
                    emailValid === false && "border-destructive focus:border-destructive animate-shake",
                  )}
                  autoFocus
                />
                {emailValid !== null && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    {emailValid ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <X className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                )}
              </div>
            </div>

            <Button type="submit" className="w-full relative overflow-hidden group" disabled={!emailValid}>
              <span className="relative z-10">Continue</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-chart-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </Button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={cn(
                    "pl-10 pr-10 transition-all duration-200",
                    passwordValid === true && "border-green-500 focus:border-green-500",
                    passwordValid === false && "border-destructive focus:border-destructive animate-shake",
                  )}
                  autoFocus
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              {passwordValid === false && (
                <p className="text-xs text-destructive">Password must be at least 6 characters</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setStep("email")}
                className="text-muted-foreground hover:text-foreground"
              >
                ← Back
              </Button>
              <Button type="button" variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                Forgot password?
              </Button>
            </div>

            <Button
              type="submit"
              className="w-full relative overflow-hidden group"
              disabled={!passwordValid || isLoading}
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  <span>Signing in...</span>
                </div>
              ) : (
                <>
                  <span className="relative z-10">Sign In</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-chart-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </>
              )}
            </Button>
          </form>
        )}

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Button
            variant="outline"
            onClick={() => handleSocialLogin("google")}
            className="relative overflow-hidden group hover:border-primary/50"
          >
            <Chrome className="h-4 w-4" />
            <span className="sr-only">Continue with Google</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSocialLogin("github")}
            className="relative overflow-hidden group hover:border-primary/50"
          >
            <Github className="h-4 w-4" />
            <span className="sr-only">Continue with GitHub</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSocialLogin("apple")}
            className="relative overflow-hidden group hover:border-primary/50"
          >
            <Apple className="h-4 w-4" />
            <span className="sr-only">Continue with Apple</span>
          </Button>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80">
            Sign up
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
