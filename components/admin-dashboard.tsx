"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/hooks/use-auth"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { LogOut, Users, TrendingUp, FileText, Building2, AlertCircle } from "lucide-react"

interface DashboardData {
  totalSubmissions: number
  departmentBreakdown: Array<{ name: string; value: number; color: string }>
  monthlyTrends: Array<{ month: string; submissions: number; satisfaction: number }>
  recentSubmissions: Array<{
    id: string
    department: string
    date: string
    satisfaction: string
    status: string
  }>
}

interface AdminDashboardProps {
  onBackToForm?: () => void
}

export function AdminDashboard({ onBackToForm }: AdminDashboardProps) {
  const { user, logout } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState("ultimo-mes")

  const handleBackToForm = () => {
    if (onBackToForm) {
      onBackToForm()
    } else {
      window.location.reload()
    }
  }

  // Mock dashboard data - in real app this would come from API
  const dashboardData: DashboardData = {
    totalSubmissions: 247,
    departmentBreakdown: [
      { name: "Ventas", value: 45, color: "#ef4444" },
      { name: "Marketing", value: 38, color: "#f59e0b" },
      { name: "Desarrollo", value: 52, color: "#10b981" },
      { name: "RRHH", value: 31, color: "#3b82f6" },
      { name: "Finanzas", value: 28, color: "#8b5cf6" },
      { name: "Operaciones", value: 35, color: "#f97316" },
      { name: "Atención Cliente", value: 18, color: "#06b6d4" },
    ],
    monthlyTrends: [
      { month: "Ene", submissions: 42, satisfaction: 78 },
      { month: "Feb", submissions: 38, satisfaction: 82 },
      { month: "Mar", submissions: 45, satisfaction: 85 },
      { month: "Abr", submissions: 41, satisfaction: 79 },
      { month: "May", submissions: 48, satisfaction: 88 },
      { month: "Jun", submissions: 33, satisfaction: 91 },
    ],
    recentSubmissions: [
      { id: "001", department: "Ventas", date: "2024-06-15", satisfaction: "Alta", status: "Procesado" },
      { id: "002", department: "Marketing", date: "2024-06-14", satisfaction: "Media", status: "Pendiente" },
      { id: "003", department: "Desarrollo", date: "2024-06-14", satisfaction: "Muy Alta", status: "Procesado" },
      { id: "004", department: "RRHH", date: "2024-06-13", satisfaction: "Alta", status: "Procesado" },
      { id: "005", department: "Finanzas", date: "2024-06-13", satisfaction: "Baja", status: "Revisión" },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Procesado":
        return "bg-green-100 text-green-800"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      case "Revisión":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSatisfactionColor = (satisfaction: string) => {
    switch (satisfaction) {
      case "Muy Alta":
        return "text-green-600"
      case "Alta":
        return "text-green-500"
      case "Media":
        return "text-yellow-500"
      case "Baja":
        return "text-red-500"
      case "Muy Baja":
        return "text-red-600"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-xl font-semibold">Panel de Control Empresarial</h1>
                <p className="text-sm text-muted-foreground">Bienvenido, {user?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={handleBackToForm} className="gap-2">
                <FileText className="h-4 w-4" />
                Volver al Formulario
              </Button>
              <Button variant="outline" onClick={logout} className="gap-2 bg-transparent">
                <LogOut className="h-4 w-4" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Evaluaciones</p>
                  <p className="text-2xl font-bold">{dashboardData.totalSubmissions}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Departamentos Activos</p>
                  <p className="text-2xl font-bold">{dashboardData.departmentBreakdown.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Satisfacción Promedio</p>
                  <p className="text-2xl font-bold">85%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <AlertCircle className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pendientes Revisión</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Resumen General</TabsTrigger>
            <TabsTrigger value="analytics">Análisis</TabsTrigger>
            <TabsTrigger value="submissions">Evaluaciones</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Department Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Distribución por Departamento</CardTitle>
                  <CardDescription>Evaluaciones recibidas por área</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={dashboardData.departmentBreakdown}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {dashboardData.departmentBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Monthly Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Tendencias Mensuales</CardTitle>
                  <CardDescription>Evaluaciones y satisfacción por mes</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={dashboardData.monthlyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="submissions" fill="#ef4444" name="Evaluaciones" />
                      <Bar dataKey="satisfaction" fill="#f59e0b" name="Satisfacción %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Análisis Detallado</CardTitle>
                <CardDescription>Métricas y tendencias empresariales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dashboardData.departmentBreakdown.map((dept, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{dept.name}</h4>
                        <Badge variant="outline">{dept.value} evaluaciones</Badge>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${(dept.value / Math.max(...dashboardData.departmentBreakdown.map((d) => d.value))) * 100}%`,
                            backgroundColor: dept.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="submissions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Evaluaciones Recientes</CardTitle>
                <CardDescription>Últimas evaluaciones recibidas del personal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">ID</th>
                        <th className="text-left p-2">Departamento</th>
                        <th className="text-left p-2">Fecha</th>
                        <th className="text-left p-2">Satisfacción</th>
                        <th className="text-left p-2">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboardData.recentSubmissions.map((submission) => (
                        <tr key={submission.id} className="border-b hover:bg-muted/50">
                          <td className="p-2 font-mono text-sm">#{submission.id}</td>
                          <td className="p-2">{submission.department}</td>
                          <td className="p-2 text-sm text-muted-foreground">{submission.date}</td>
                          <td className="p-2">
                            <span className={getSatisfactionColor(submission.satisfaction)}>
                              {submission.satisfaction}
                            </span>
                          </td>
                          <td className="p-2">
                            <Badge className={getStatusColor(submission.status)}>{submission.status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
