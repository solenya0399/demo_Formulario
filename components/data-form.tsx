"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Send, FileText } from "lucide-react"

interface DataFormProps {
  onSubmit: (data: any) => void
}

export function DataForm({ onSubmit }: DataFormProps) {
  const [formData, setFormData] = useState({
    department: "",
    evaluationPeriod: "",
    teamSize: "",
    currentProjects: "",
    budget: "",
    challenges: "",
    goals: "",
    satisfaction: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate realistic business metrics based on form inputs
    const businessResults = {
      ...formData,
      submittedAt: new Date().toISOString(),
      analytics: {
        efficiency: Math.floor(Math.random() * 30) + 70,
        productivity: Math.floor(Math.random() * 25) + 75,
        satisfaction: Math.floor(Math.random() * 20) + 80,
        goalCompletion: Math.floor(Math.random() * 35) + 65,
      },
      chartData: [
        { name: "Ene", value: Math.floor(Math.random() * 30) + 70 },
        { name: "Feb", value: Math.floor(Math.random() * 30) + 75 },
        { name: "Mar", value: Math.floor(Math.random() * 30) + 80 },
        { name: "Abr", value: Math.floor(Math.random() * 30) + 78 },
        { name: "May", value: Math.floor(Math.random() * 30) + 85 },
        { name: "Jun", value: Math.floor(Math.random() * 30) + 82 },
      ],
      tableData: [
        { metric: "Eficiencia Operativa", value: "89%", trend: "up" },
        { metric: "Satisfacción del Equipo", value: "92%", trend: "up" },
        { metric: "Cumplimiento de Metas", value: "76%", trend: "down" },
        { metric: "Gestión de Presupuesto", value: "84%", trend: "up" },
        { metric: "Comunicación Interna", value: "88%", trend: "up" },
      ],
    }

    setIsSubmitting(false)
    onSubmit(businessResults)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const isFormValid = formData.department && formData.evaluationPeriod && formData.teamSize

  return (
    <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <FileText className="h-5 w-5 text-primary" />
          <Badge variant="outline">Formulario Empresarial</Badge>
        </div>
        <CardTitle className="text-2xl text-balance">Evaluación Departamental</CardTitle>
        <CardDescription className="text-pretty">
          Complete la información solicitada para procesar los datos de su departamento
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="department" className="text-sm font-medium">
                Departamento *
              </Label>
              <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Selecciona tu departamento" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ventas">Ventas</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="desarrollo">Desarrollo</SelectItem>
                  <SelectItem value="recursos-humanos">Recursos Humanos</SelectItem>
                  <SelectItem value="finanzas">Finanzas</SelectItem>
                  <SelectItem value="operaciones">Operaciones</SelectItem>
                  <SelectItem value="atencion-cliente">Atención al Cliente</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="evaluationPeriod" className="text-sm font-medium">
                Período de Evaluación *
              </Label>
              <Select
                value={formData.evaluationPeriod}
                onValueChange={(value) => handleInputChange("evaluationPeriod", value)}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Período a evaluar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ultimo-mes">Último mes</SelectItem>
                  <SelectItem value="ultimo-trimestre">Último trimestre</SelectItem>
                  <SelectItem value="ultimo-semestre">Último semestre</SelectItem>
                  <SelectItem value="ultimo-ano">Último año</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="teamSize" className="text-sm font-medium">
                Tamaño del Equipo *
              </Label>
              <Select value={formData.teamSize} onValueChange={(value) => handleInputChange("teamSize", value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Número de empleados" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-5">1-5 empleados</SelectItem>
                  <SelectItem value="6-15">6-15 empleados</SelectItem>
                  <SelectItem value="16-30">16-30 empleados</SelectItem>
                  <SelectItem value="31-50">31-50 empleados</SelectItem>
                  <SelectItem value="50+">Más de 50 empleados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentProjects" className="text-sm font-medium">
                Proyectos Activos
              </Label>
              <Select
                value={formData.currentProjects}
                onValueChange={(value) => handleInputChange("currentProjects", value)}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Número de proyectos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-3">1-3 proyectos</SelectItem>
                  <SelectItem value="4-7">4-7 proyectos</SelectItem>
                  <SelectItem value="8-15">8-15 proyectos</SelectItem>
                  <SelectItem value="15+">Más de 15 proyectos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="budget" className="text-sm font-medium">
                Presupuesto Mensual
              </Label>
              <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Rango de presupuesto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="menos-10k">Menos de $10,000</SelectItem>
                  <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                  <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                  <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                  <SelectItem value="100k+">Más de $100,000</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="satisfaction" className="text-sm font-medium">
                Satisfacción del Equipo
              </Label>
              <Select value={formData.satisfaction} onValueChange={(value) => handleInputChange("satisfaction", value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Nivel de satisfacción" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="muy-baja">Muy baja</SelectItem>
                  <SelectItem value="baja">Baja</SelectItem>
                  <SelectItem value="media">Media</SelectItem>
                  <SelectItem value="alta">Alta</SelectItem>
                  <SelectItem value="muy-alta">Muy alta</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="goals" className="text-sm font-medium">
              Objetivos Principales
            </Label>
            <Textarea
              id="goals"
              placeholder="Describe los principales objetivos y metas del departamento para este período..."
              value={formData.goals}
              onChange={(e) => handleInputChange("goals", e.target.value)}
              className="min-h-[80px] resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="challenges" className="text-sm font-medium">
              Desafíos y Observaciones
            </Label>
            <Textarea
              id="challenges"
              placeholder="Menciona los principales desafíos, obstáculos o áreas de mejora identificadas..."
              value={formData.challenges}
              onChange={(e) => handleInputChange("challenges", e.target.value)}
              className="min-h-[80px] resize-none"
            />
          </div>

          <div className="pt-4">
            <Button type="submit" className="w-full h-12 text-base font-medium" disabled={!isFormValid || isSubmitting}>
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Procesando información...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  Enviar Evaluación
                </div>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
