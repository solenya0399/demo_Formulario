"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/hooks/use-auth"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { LogOut, Users, TrendingUp, FileText, Utensils, AlertCircle, Download } from "lucide-react"

interface ComedorData {
  totalEncuestas: number
  usuariosComedor: number
  calificacionPromedio: number
  respuestasPorArea: Array<{ area: string; total: number; usaComedor: number; noUsaComedor: number }>
  calificacionesServicio: Array<{ calificacion: string; cantidad: number }>
  evaluacionInstalaciones: {
    iluminacion: { buena: number; regular: number; mala: number }
    ventilacion: { buena: number; regular: number; mala: number }
    mobiliario: { buena: number; regular: number; mala: number }
    limpieza: { buena: number; regular: number; mala: number }
  }
  actitudPersonal: Array<{ nivel: string; cantidad: number }>
  saborAlimentos: Array<{ nivel: string; cantidad: number }>
  frecuenciaUso: Array<{ dias: string; cantidad: number }>
  mejoraSugeridas: Array<{ mejora: string; votos: number }>
  encuestasRecientes: Array<{
    id: string
    area: string
    fecha: string
    usaComedor: string
    calificacion: string
    actitudServicio: string
    saborAlimentos: string
    portaEPP: string
  }>
}

interface AdminDashboardProps {
  onBackToForm?: () => void
}

export function AdminDashboard({ onBackToForm }: AdminDashboardProps) {
  const { user, logout } = useAuth()

  const handleBackToForm = () => {
    if (onBackToForm) {
      onBackToForm()
    } else {
      window.location.reload()
    }
  }

  const comedorData: ComedorData = {
    totalEncuestas: 156,
    usuariosComedor: 134,
    calificacionPromedio: 7.6,
    respuestasPorArea: [
      { area: "Administración", total: 28, usaComedor: 25, noUsaComedor: 3 },
      { area: "Producción", total: 42, usaComedor: 38, noUsaComedor: 4 },
      { area: "Ventas", total: 22, usaComedor: 20, noUsaComedor: 2 },
      { area: "Recursos Humanos", total: 18, usaComedor: 16, noUsaComedor: 2 },
      { area: "Mantenimiento", total: 31, usaComedor: 28, noUsaComedor: 3 },
      { area: "Calidad", total: 15, usaComedor: 7, noUsaComedor: 8 },
    ],
    calificacionesServicio: [
      { calificacion: "1-3", cantidad: 8 },
      { calificacion: "4-5", cantidad: 15 },
      { calificacion: "6-7", cantidad: 45 },
      { calificacion: "8-9", cantidad: 67 },
      { calificacion: "10", cantidad: 21 },
    ],
    evaluacionInstalaciones: {
      iluminacion: { buena: 89, regular: 52, mala: 15 },
      ventilacion: { buena: 76, regular: 58, mala: 22 },
      mobiliario: { buena: 82, regular: 61, mala: 13 },
      limpieza: { buena: 95, regular: 48, mala: 13 },
    },
    actitudPersonal: [
      { nivel: "Excelente", cantidad: 32 },
      { nivel: "Muy bueno", cantidad: 45 },
      { nivel: "Bueno", cantidad: 38 },
      { nivel: "Regular", cantidad: 28 },
      { nivel: "Malo", cantidad: 10 },
      { nivel: "Muy malo", cantidad: 3 },
    ],
    saborAlimentos: [
      { nivel: "Muy bueno", cantidad: 28 },
      { nivel: "Bueno", cantidad: 52 },
      { nivel: "Regular", cantidad: 48 },
      { nivel: "Malo", cantidad: 22 },
      { nivel: "Muy malo", cantidad: 6 },
    ],
    frecuenciaUso: [
      { dias: "1-2 días", cantidad: 25 },
      { dias: "3-4 días", cantidad: 48 },
      { dias: "5 días", cantidad: 52 },
      { dias: "6-7 días", cantidad: 9 },
    ],
    mejoraSugeridas: [
      { mejora: "Sabor", votos: 78 },
      { mejora: "Variedad del menú", votos: 65 },
      { mejora: "Tiempo de servicio", votos: 52 },
      { mejora: "Temperatura de alimentos", votos: 48 },
      { mejora: "Limpieza", votos: 35 },
      { mejora: "Atención al cliente", votos: 32 },
      { mejora: "Porciones", votos: 28 },
      { mejora: "Ambiente", votos: 22 },
      { mejora: "Horarios", votos: 18 },
      { mejora: "Precio", votos: 15 },
    ],
    encuestasRecientes: [
      {
        id: "001",
        area: "Producción",
        fecha: "2024-06-15",
        usaComedor: "Sí",
        calificacion: "8",
        actitudServicio: "Bueno",
        saborAlimentos: "Regular",
        portaEPP: "Sí",
      },
      {
        id: "002",
        area: "Administración",
        fecha: "2024-06-14",
        usaComedor: "Sí",
        calificacion: "6",
        actitudServicio: "Regular",
        saborAlimentos: "Malo",
        portaEPP: "No",
      },
      {
        id: "003",
        area: "Ventas",
        fecha: "2024-06-14",
        usaComedor: "Sí",
        calificacion: "9",
        actitudServicio: "Excelente",
        saborAlimentos: "Bueno",
        portaEPP: "Sí",
      },
      {
        id: "004",
        area: "Recursos Humanos",
        fecha: "2024-06-13",
        usaComedor: "No",
        calificacion: "7",
        actitudServicio: "Bueno",
        saborAlimentos: "N/A",
        portaEPP: "Sí",
      },
      {
        id: "005",
        area: "Mantenimiento",
        fecha: "2024-06-13",
        usaComedor: "Sí",
        calificacion: "5",
        actitudServicio: "Malo",
        saborAlimentos: "Muy malo",
        portaEPP: "No",
      },
    ],
  }

  const exportToCSV = () => {
    const csvContent = [
      ["ID", "Área", "Fecha", "Usa Comedor", "Calificación", "Actitud Servicio", "Sabor Alimentos", "Porta EPP"],
      ...comedorData.encuestasRecientes.map((row) => [
        row.id,
        row.area,
        row.fecha,
        row.usaComedor,
        row.calificacion,
        row.actitudServicio,
        row.saborAlimentos,
        row.portaEPP,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "encuestas_comedor.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const getCalificacionColor = (calificacion: string) => {
    const score = Number.parseInt(calificacion)
    if (score >= 8) return "text-green-600"
    if (score >= 6) return "text-yellow-500"
    return "text-red-500"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Utensils className="h-6 w-6 text-primary flex-shrink-0" />
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-semibold truncate">Panel de Control - Evaluación de Comedor</h1>
                <p className="text-sm text-muted-foreground">Bienvenido, {user?.name}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <Button variant="ghost" onClick={exportToCSV} className="gap-2 text-sm">
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Exportar CSV</span>
                <span className="sm:hidden">Exportar</span>
              </Button>
              <Button variant="ghost" onClick={handleBackToForm} className="gap-2 text-sm">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Volver al Formulario</span>
                <span className="sm:hidden">Formulario</span>
              </Button>
              <Button variant="outline" onClick={logout} className="gap-2 bg-transparent text-sm">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Cerrar Sesión</span>
                <span className="sm:hidden">Salir</span>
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
                  <p className="text-sm text-muted-foreground">Total Encuestas</p>
                  <p className="text-2xl font-bold">{comedorData.totalEncuestas}</p>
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
                  <p className="text-sm text-muted-foreground">Usuarios del Comedor</p>
                  <p className="text-2xl font-bold">{comedorData.usuariosComedor}</p>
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
                  <p className="text-sm text-muted-foreground">Calificación Promedio</p>
                  <p className="text-2xl font-bold">{comedorData.calificacionPromedio}/10</p>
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
                  <p className="text-sm text-muted-foreground">Calificaciones Bajas</p>
                  <p className="text-2xl font-bold">
                    {comedorData.calificacionesServicio.slice(0, 2).reduce((sum, item) => sum + item.cantidad, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="resumen" className="space-y-6">
          <div className="w-full overflow-x-auto">
            <TabsList className="grid w-full grid-cols-4 min-w-[400px] sm:min-w-0">
              <TabsTrigger value="resumen" className="text-xs sm:text-sm px-2 sm:px-4">
                <span className="hidden sm:inline">Resumen</span>
                <span className="sm:hidden">Inicio</span>
              </TabsTrigger>
              <TabsTrigger value="instalaciones" className="text-xs sm:text-sm px-2 sm:px-4">
                <span className="hidden sm:inline">Instalaciones</span>
                <span className="sm:hidden">Lugar</span>
              </TabsTrigger>
              <TabsTrigger value="servicio" className="text-xs sm:text-sm px-2 sm:px-4">
                <span className="hidden sm:inline">Servicio</span>
                <span className="sm:hidden">Servicio</span>
              </TabsTrigger>
              <TabsTrigger value="datos" className="text-xs sm:text-sm px-2 sm:px-4">
                <span className="hidden sm:inline">Datos Detallados</span>
                <span className="sm:hidden">Datos</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="resumen" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Uso del Comedor por Área</CardTitle>
                  <CardDescription>Participación y uso del servicio por área</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comedorData.respuestasPorArea}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="area" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="usaComedor" fill="#10b981" name="Usa Comedor" />
                      <Bar dataKey="noUsaComedor" fill="#ef4444" name="No Usa Comedor" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Distribución de Calificaciones</CardTitle>
                  <CardDescription>Calificaciones generales del servicio (1-10)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={comedorData.calificacionesServicio}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="cantidad"
                        label={({ calificacion, cantidad }) => `${calificacion}: ${cantidad}`}
                      >
                        {comedorData.calificacionesServicio.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={`hsl(${120 - index * 30}, 70%, 50%)`} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="instalaciones" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(comedorData.evaluacionInstalaciones).map(([categoria, datos]) => (
                <Card key={categoria}>
                  <CardHeader>
                    <CardTitle className="capitalize">{categoria}</CardTitle>
                    <CardDescription>Evaluación de {categoria} del comedor</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(datos).map(([nivel, cantidad]) => (
                        <div key={nivel} className="flex items-center justify-between">
                          <span className="capitalize">{nivel}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  nivel === "buena"
                                    ? "bg-green-500"
                                    : nivel === "regular"
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                }`}
                                style={{ width: `${(cantidad / comedorData.totalEncuestas) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{cantidad}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="servicio" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Actitud del Personal</CardTitle>
                  <CardDescription>Evaluación del trato y servicio</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comedorData.actitudPersonal}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="nivel" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="cantidad" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sabor de los Alimentos</CardTitle>
                  <CardDescription>Evaluación de la calidad gastronómica</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comedorData.saborAlimentos}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="nivel" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="cantidad" fill="#f59e0b" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Mejoras Más Solicitadas</CardTitle>
                  <CardDescription>Aspectos que los usuarios desean mejorar</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {comedorData.mejoraSugeridas.slice(0, 8).map((mejora, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span>{mejora.mejora}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{
                                width: `${(mejora.votos / Math.max(...comedorData.mejoraSugeridas.map((m) => m.votos))) * 100}%`,
                              }}
                            />
                          </div>
                          <span className="text-sm font-medium w-8">{mejora.votos}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="datos" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Encuestas Detalladas</CardTitle>
                    <CardDescription>Datos completos de las evaluaciones recibidas</CardDescription>
                  </div>
                  <Button onClick={exportToCSV} className="gap-2">
                    <Download className="h-4 w-4" />
                    Exportar
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">ID</th>
                        <th className="text-left p-2">Área</th>
                        <th className="text-left p-2">Fecha</th>
                        <th className="text-left p-2">Usa Comedor</th>
                        <th className="text-left p-2">Calificación</th>
                        <th className="text-left p-2">Actitud Servicio</th>
                        <th className="text-left p-2">Sabor Alimentos</th>
                        <th className="text-left p-2">Porta EPP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comedorData.encuestasRecientes.map((encuesta) => (
                        <tr key={encuesta.id} className="border-b hover:bg-muted/50">
                          <td className="p-2 font-mono text-sm">#{encuesta.id}</td>
                          <td className="p-2">{encuesta.area}</td>
                          <td className="p-2 text-sm text-muted-foreground">{encuesta.fecha}</td>
                          <td className="p-2">
                            <Badge variant={encuesta.usaComedor === "Sí" ? "default" : "secondary"}>
                              {encuesta.usaComedor}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <span className={getCalificacionColor(encuesta.calificacion)}>
                              {encuesta.calificacion}/10
                            </span>
                          </td>
                          <td className="p-2">{encuesta.actitudServicio}</td>
                          <td className="p-2">{encuesta.saborAlimentos}</td>
                          <td className="p-2">
                            <Badge variant={encuesta.portaEPP === "Sí" ? "default" : "destructive"}>
                              {encuesta.portaEPP}
                            </Badge>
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
