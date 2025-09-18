"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { LoginForm } from "@/components/login-form"
import { AdminDashboard } from "@/components/admin-dashboard"
import { DataForm } from "@/components/data-form"
import { ThankYouPage } from "@/components/thank-you-page"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Utensils, Settings } from "lucide-react"

export default function HomePage() {
  const { isAuthenticated, login } = useAuth()
  const [formData, setFormData] = useState(null)
  const [showThankYou, setShowThankYou] = useState(false)
  const [showAdminPanel, setShowAdminPanel] = useState(false)

  const handleFormSubmit = async (data: any) => {
    const submissionData = {
      ...data,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      status: "completed",
    }

    const existingData = JSON.parse(localStorage.getItem("comedorEncuestas") || "[]")
    existingData.push(submissionData)
    localStorage.setItem("comedorEncuestas", JSON.stringify(existingData))

    setFormData(submissionData)
    setShowThankYou(true)
  }

  const handleNewForm = () => {
    setFormData(null)
    setShowThankYou(false)
  }

  const handleLogin = (credentials: { email: string; password: string }) => {
    login(credentials)
    setShowAdminPanel(true)
  }

  const handleBackFromAdmin = () => {
    setShowAdminPanel(false)
    setShowThankYou(false)
    setFormData(null)
  }

  const handleBackFromLogin = () => {
    setShowAdminPanel(false)
  }

  // Show admin dashboard if authenticated and admin panel is requested
  if (isAuthenticated && showAdminPanel) {
    return <AdminDashboard onBackToForm={handleBackFromAdmin} />
  }

  // Show login form if trying to access admin but not authenticated
  if (!isAuthenticated && showAdminPanel) {
    return <LoginForm onLogin={handleLogin} onBack={handleBackFromLogin} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Utensils className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-balance">Sistema de Evaluación</h1>
                <p className="text-sm text-muted-foreground">Encuesta de satisfacción del comedor</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="hidden sm:flex">
                <Utensils className="h-3 w-3 mr-1" />
                Comedor v1.0
              </Badge>
              <Button variant="outline" size="sm" onClick={() => setShowAdminPanel(true)} className="gap-2">
                <Settings className="h-4 w-4" />
                Admin
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {showThankYou ? (
          <ThankYouPage onNewForm={handleNewForm} />
        ) : (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                Evaluación del
                <span className="text-primary"> Servicio de Comedor</span>
              </h2>
              <p className="text-lg text-muted-foreground text-pretty max-w-xl mx-auto">
                Tu opinión nos ayuda a mejorar. Comparte tu experiencia con el servicio de comedor.
              </p>
            </div>

            <DataForm onSubmit={handleFormSubmit} />
          </div>
        )}
      </main>

      <footer className="border-t bg-card/30 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 Sistema de Evaluación de Comedor. Uso interno.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
