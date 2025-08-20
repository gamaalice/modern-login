"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Fingerprint,
  QrCode,
  Sparkles,
  Check,
  X,
  Zap,
  Shield,
  Star,
  Trophy,
} from "lucide-react"

type LoginStep = "welcome" | "email" | "password" | "biometric" | "qr" | "magic-link"
type AuthMethod = "email" | "biometric" | "qr" | "magic-link"

export function AdvancedLoginPortal() {
  const [step, setStep] = useState<LoginStep>("welcome")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [emailValid, setEmailValid] = useState<boolean | null>(null)
  const [passwordValid, setPasswordValid] = useState<boolean | null>(null)
  const [achievements, setAchievements] = useState<string[]>([])
  const [showAchievement, setShowAchievement] = useState<string | null>(null)

  // Real-time email validation
  useEffect(() => {
    if (email.length === 0) {
      setEmailValid(null)
      return
    }
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    setEmailValid(isValid)

    if (isValid && !achievements.includes("email-ninja")) {
      addAchievement("email-ninja", "📧 Email Ninja - Formato perfeito!")
    }
  }, [email, achievements])

  // Real-time password validation
  useEffect(() => {
    if (password.length === 0) {
      setPasswordValid(null)
      return
    }
    const isValid = password.length >= 8
    setPasswordValid(isValid)

    if (isValid && !achievements.includes("security-master")) {
      addAchievement("security-master", "🔒 Security Master - Senha forte!")
    }
  }, [password, achievements])

  const addAchievement = (id: string, message: string) => {
    setAchievements((prev) => [...prev, id])
    setShowAchievement(message)
    setTimeout(() => setShowAchievement(null), 3000)
  }

  const handleEmailSubmit = () => {
    if (emailValid) {
      setStep("password")
      addAchievement("progressive-pro", "⚡ Progressive Pro - Fluxo otimizado!")
    }
  }

  const handleBiometricAuth = async () => {
    setIsLoading(true)
    // Simulate biometric authentication
    setTimeout(() => {
      setIsLoading(false)
      addAchievement("biometric-hero", "👆 Biometric Hero - Futuro chegou!")
      // Simulate successful login
    }, 2000)
  }

  const handleQRAuth = () => {
    setStep("qr")
    addAchievement("qr-master", "📱 QR Master - Tecnologia avançada!")
  }

  const handleMagicLink = async () => {
    if (emailValid) {
      setIsLoading(true)
      setStep("magic-link")
      setTimeout(() => {
        setIsLoading(false)
        addAchievement("magic-wizard", "✨ Magic Wizard - Sem senhas!")
      }, 1500)
    }
  }

  const renderWelcomeStep = () => (
    <div className="text-center space-y-6 animate-fade-in-up">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent animate-gradient-text">
          Bem-vindo de Volta
        </h1>
        <p className="text-gray-600">Escolha como deseja entrar</p>
      </div>

      <div className="grid gap-3">
        <Button
          onClick={() => setStep("email")}
          className="h-12 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 transform hover:scale-105 transition-all duration-200"
        >
          <Mail className="w-4 h-4 mr-2" />
          Login com Email
        </Button>

        <Button
          onClick={handleBiometricAuth}
          variant="outline"
          className="h-12 border-2 hover:border-indigo-300 hover:bg-indigo-50 transform hover:scale-105 transition-all duration-200 bg-transparent"
          disabled={isLoading}
        >
          <Fingerprint className="w-4 h-4 mr-2" />
          {isLoading ? "Autenticando..." : "Biometria"}
        </Button>

        <Button
          onClick={handleQRAuth}
          variant="outline"
          className="h-12 border-2 hover:border-cyan-300 hover:bg-cyan-50 transform hover:scale-105 transition-all duration-200 bg-transparent"
        >
          <QrCode className="w-4 h-4 mr-2" />
          QR Code
        </Button>
      </div>
    </div>
  )

  const renderEmailStep = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Digite seu email</h2>
        <p className="text-gray-600">Vamos começar com seu endereço de email</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`pl-10 pr-10 h-12 transition-all duration-200 ${
              emailValid === true
                ? "border-green-500 bg-green-50"
                : emailValid === false
                  ? "border-red-500 bg-red-50 animate-shake"
                  : ""
            }`}
          />
          {emailValid !== null && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              {emailValid ? (
                <Check className="w-4 h-4 text-green-500 animate-bounce" />
              ) : (
                <X className="w-4 h-4 text-red-500 animate-pulse" />
              )}
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleEmailSubmit}
            disabled={!emailValid}
            className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 disabled:opacity-50 transform hover:scale-105 transition-all duration-200"
          >
            Continuar
          </Button>
          <Button
            onClick={handleMagicLink}
            disabled={!emailValid || isLoading}
            variant="outline"
            className="h-12 px-4 hover:bg-purple-50 hover:border-purple-300 transform hover:scale-105 transition-all duration-200 bg-transparent"
          >
            <Sparkles className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-xs text-center text-gray-500">Clique na varinha para receber um magic link ✨</p>
      </div>
    </div>
  )

  const renderPasswordStep = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Sua senha</h2>
        <p className="text-gray-600">Agora digite sua senha secreta</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`pl-10 pr-10 h-12 transition-all duration-200 ${
              passwordValid === true
                ? "border-green-500 bg-green-50"
                : passwordValid === false
                  ? "border-red-500 bg-red-50 animate-shake"
                  : ""
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <Button
          disabled={!passwordValid}
          className="w-full h-12 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:opacity-50 transform hover:scale-105 transition-all duration-200"
        >
          <Shield className="w-4 h-4 mr-2" />
          Entrar com Segurança
        </Button>
      </div>
    </div>
  )

  const renderQRStep = () => (
    <div className="text-center space-y-6 animate-fade-in-up">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Escaneie o QR Code</h2>
        <p className="text-gray-600">Use seu celular para entrar instantaneamente</p>
      </div>

      <div className="flex justify-center">
        <div className="w-48 h-48 bg-gradient-to-br from-indigo-100 to-cyan-100 rounded-2xl flex items-center justify-center animate-pulse">
          <QrCode className="w-32 h-32 text-indigo-600" />
        </div>
      </div>

      <Button
        onClick={() => setStep("welcome")}
        variant="outline"
        className="transform hover:scale-105 transition-all duration-200"
      >
        Voltar
      </Button>
    </div>
  )

  const renderMagicLinkStep = () => (
    <div className="text-center space-y-6 animate-fade-in-up">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Magic Link Enviado!</h2>
        <p className="text-gray-600">Verifique seu email e clique no link mágico</p>
      </div>

      <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center animate-bounce">
        <Sparkles className="w-12 h-12 text-purple-600" />
      </div>

      <div className="text-sm text-gray-500">
        Enviado para: <span className="font-medium text-gray-700">{email}</span>
      </div>
    </div>
  )

  return (
    <div className="w-full max-w-md mx-auto relative">
      {/* Achievement notification */}
      {showAchievement && (
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 z-20 animate-bounce-in">
          <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 text-sm font-medium shadow-lg">
            <Trophy className="w-4 h-4 mr-1" />
            {showAchievement}
          </Badge>
        </div>
      )}

      <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-2xl animate-float">
        <CardHeader className="text-center pb-2">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-600 to-cyan-600 rounded-2xl flex items-center justify-center mb-4 animate-pulse">
            <Zap className="w-8 h-8 text-white" />
          </div>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          {step === "welcome" && renderWelcomeStep()}
          {step === "email" && renderEmailStep()}
          {step === "password" && renderPasswordStep()}
          {step === "qr" && renderQRStep()}
          {step === "magic-link" && renderMagicLinkStep()}
        </CardContent>
      </Card>

      {/* Social login */}
      {(step === "welcome" || step === "email") && (
        <div className="mt-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">ou continue com</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { name: "Google", icon: "🔍", color: "hover:bg-red-50 hover:border-red-200" },
              { name: "GitHub", icon: "🐙", color: "hover:bg-gray-50 hover:border-gray-300" },
              { name: "Apple", icon: "🍎", color: "hover:bg-gray-50 hover:border-gray-300" },
            ].map((provider) => (
              <Button
                key={provider.name}
                variant="outline"
                className={`h-12 ${provider.color} transform hover:scale-105 transition-all duration-200`}
              >
                <span className="text-lg">{provider.icon}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Achievements counter */}
      {achievements.length > 0 && (
        <div className="mt-4 text-center animate-fade-in">
          <Badge variant="secondary" className="bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800">
            <Star className="w-3 h-3 mr-1" />
            {achievements.length} conquista{achievements.length > 1 ? "s" : ""} desbloqueada
            {achievements.length > 1 ? "s" : ""}
          </Badge>
        </div>
      )}
    </div>
  )
}
