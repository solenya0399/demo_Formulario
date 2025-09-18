"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { LoginForm } from "@/components/login-form"
import { AdminDashboard } from "@/components/admin-dashboard"
import { DataForm } from "@/components/data-form"
import { ResultsDashboard } from "@/components/results-dashboard"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart3, TrendingUp, Users, Target, Settings } from "lucide-react"

export default function HomePage() {
  const { isAuthenticated, login } = useAuth()
  const [formData, setFormData] = useState(null)
  const [showResults, setShowResults] = useState(false)
  const [showAdminPanel, setShowAdminPanel] = useState(false)

  const handleFormSubmit = async (data: any) => {
    const submissionData = {
      ...data,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      status: "processed",
    }

    // In real app, this would save to actual database
    console.log("[v0] Saving submission to database:", submissionData)

    setFormData(submissionData)
    setShowResults(true)
  }

  const handleNewForm = () => {
    setFormData(null)
    setShowResults(false)
  }

  const handleLogin = (credentials: { email: string; password: string }) => {
    login(credentials)
    setShowAdminPanel(true)
  }

  const handleBackFromAdmin = () => {
    setShowAdminPanel(false)
    setShowResults(false)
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
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <BarChart3 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-balance">Sistema Interno</h1>
                <p className="text-sm text-muted-foreground">Evaluación de operaciones empresariales</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="hidden sm:flex">
                <TrendingUp className="h-3 w-3 mr-1" />
                Interno v1.0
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
        {!showResults ? (
          <div className="max-w-2xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                Evaluación de
                <span className="text-primary"> Operaciones Internas</span>
              </h2>
              <p className="text-lg text-muted-foreground text-pretty max-w-xl mx-auto">
                Completa este formulario para evaluar el rendimiento de tu departamento y generar reportes analíticos
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Personal</h3>
                  <p className="text-sm text-muted-foreground">Evaluación de equipos</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <BarChart3 className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Métricas</h3>
                  <p className="text-sm text-muted-foreground">Análisis de rendimiento</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Objetivos</h3>
                  <p className="text-sm text-muted-foreground">Seguimiento de metas</p>
                </CardContent>
              </Card>
            </div>

            {/* Form */}
            <DataForm onSubmit={handleFormSubmit} />
          </div>
        ) : (
          <ResultsDashboard data={formData} onNewForm={handleNewForm} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/30 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 Sistema Interno. Uso exclusivo del personal autorizado.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
