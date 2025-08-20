"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Lock, Eye, EyeOff, Github, Chrome, Apple } from "lucide-react"

export function SimpleLoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate login
    setTimeout(() => {
      setIsLoading(false)
      console.log("Login attempt:", { email, password })
    }, 2000)
  }

  return (
    <Card className="w-full bg-white/95 backdrop-blur-sm shadow-2xl border-0 animate-fade-in-up">
      <CardHeader className="text-center pb-6">
        <CardTitle className="text-3xl font-serif text-jacarta mb-2">Bem-vindo de volta</CardTitle>
        <CardDescription className="text-old-lavender text-lg">Entre na sua conta para continuar</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-jacarta font-medium">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-middle-purple h-5 w-5" />
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 border-2 border-queen-pink/30 focus:border-middle-purple transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-jacarta font-medium">
              Senha
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-middle-purple h-5 w-5" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 h-12 border-2 border-queen-pink/30 focus:border-middle-purple transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-middle-purple hover:text-jacarta transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 text-old-lavender">
              <input type="checkbox" className="rounded border-queen-pink/30" />
              <span>Lembrar de mim</span>
            </label>
            <a href="#" className="text-middle-purple hover:text-jacarta transition-colors">
              Esqueceu a senha?
            </a>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-gradient-to-r from-middle-purple to-old-lavender hover:from-jacarta hover:to-brown-chocolate text-white font-medium transition-all duration-300 transform hover:scale-[1.02]"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Entrando...</span>
              </div>
            ) : (
              "Entrar"
            )}
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-queen-pink/30" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-old-lavender">ou continue com</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Button
            variant="outline"
            className="h-12 border-2 border-queen-pink/30 hover:border-middle-purple hover:bg-queen-pink/10 transition-all bg-transparent"
          >
            <Chrome className="h-5 w-5 text-middle-purple" />
          </Button>
          <Button
            variant="outline"
            className="h-12 border-2 border-queen-pink/30 hover:border-middle-purple hover:bg-queen-pink/10 transition-all bg-transparent"
          >
            <Github className="h-5 w-5 text-middle-purple" />
          </Button>
          <Button
            variant="outline"
            className="h-12 border-2 border-queen-pink/30 hover:border-middle-purple hover:bg-queen-pink/10 transition-all bg-transparent"
          >
            <Apple className="h-5 w-5 text-middle-purple" />
          </Button>
        </div>

        <p className="text-center text-sm text-old-lavender">
          Não tem uma conta?{" "}
          <a href="#" className="text-middle-purple hover:text-jacarta font-medium transition-colors">
            Cadastre-se
          </a>
        </p>
      </CardContent>
    </Card>
  )
}
