"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Send, Utensils } from "lucide-react"

interface DataFormProps {
  onSubmit: (data: any) => void
}

export function DataForm({ onSubmit }: DataFormProps) {
  const [formData, setFormData] = useState({
    area: "",
    usaComedor: "",
    frecuenciaSemanal: "",
    actitudServicio: "",
    portaEPP: "",
    iluminacion: "",
    ventilacion: "",
    mobiliario: "",
    limpiezaSalon: "",
    saborAlimentos: "",
    menuSugerencias: "",
    mejoras: [] as string[],
    calificacionGeneral: "",
    razonCalificacion: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (hasSubmitted) return

    setIsSubmitting(true)
    setHasSubmitted(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    const submissionData = {
      ...formData,
      submittedAt: new Date().toISOString(),
      id: Date.now().toString(),
    }

    setIsSubmitting(false)
    onSubmit(submissionData)
  }

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCheckboxChange = (field: string, value: string, checked: boolean) => {
    setFormData((prev) => {
      const currentValues = prev[field as keyof typeof prev] as string[]
      if (checked) {
        return { ...prev, [field]: [...currentValues, value] }
      } else {
        return { ...prev, [field]: currentValues.filter((item) => item !== value) }
      }
    })
  }

  const isFormValid = formData.area && formData.usaComedor && formData.calificacionGeneral

  return (
    <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Utensils className="h-5 w-5 text-primary" />
          <Badge variant="outline">Evaluación de Servicio</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="area" className="text-sm font-medium">
              ¿A qué área perteneces? *
            </Label>
            <Textarea
              id="area"
              placeholder="Escribe el área o departamento al que perteneces..."
              value={formData.area}
              onChange={(e) => handleInputChange("area", e.target.value)}
              className="min-h-[60px] resize-none"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">¿Haces uso del comedor? *</Label>
            <RadioGroup value={formData.usaComedor} onValueChange={(value) => handleInputChange("usaComedor", value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="si" id="usa-si" />
                <Label htmlFor="usa-si">Sí</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="usa-no" />
                <Label htmlFor="usa-no">No</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frecuencia" className="text-sm font-medium">
              ¿Cuántas veces a la semana haces uso del servicio de comedor?
            </Label>
            <Select
              value={formData.frecuenciaSemanal}
              onValueChange={(value) => handleInputChange("frecuenciaSemanal", value)}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Selecciona la frecuencia" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 vez por semana</SelectItem>
                <SelectItem value="2">2 veces por semana</SelectItem>
                <SelectItem value="3">3 veces por semana</SelectItem>
                <SelectItem value="4">4 veces por semana</SelectItem>
                <SelectItem value="5">5 veces por semana</SelectItem>
                <SelectItem value="6">6 veces por semana</SelectItem>
                <SelectItem value="7">7 veces por semana</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">
              ¿Cómo calificas la actitud de servicio y trato recibido por el personal de comedor?
            </Label>
            <Select
              value={formData.actitudServicio}
              onValueChange={(value) => handleInputChange("actitudServicio", value)}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Selecciona una opción" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="excelente">Excelente</SelectItem>
                <SelectItem value="muy-bueno">Muy bueno</SelectItem>
                <SelectItem value="bueno">Bueno</SelectItem>
                <SelectItem value="regular">Regular</SelectItem>
                <SelectItem value="malo">Malo</SelectItem>
                <SelectItem value="muy-malo">Muy malo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">
              ¿El personal de comedor porta su EPP correctamente? (cofia, cubrebocas y uniforme)
            </Label>
            <RadioGroup value={formData.portaEPP} onValueChange={(value) => handleInputChange("portaEPP", value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="si" id="epp-si" />
                <Label htmlFor="epp-si">Sí</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="epp-no" />
                <Label htmlFor="epp-no">No</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium">¿Cómo consideras la iluminación del comedor?</Label>
              <Select value={formData.iluminacion} onValueChange={(value) => handleInputChange("iluminacion", value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Selecciona una opción" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buena">Buena</SelectItem>
                  <SelectItem value="regular">Regular</SelectItem>
                  <SelectItem value="mala">Mala</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">¿Cómo consideras la ventilación del comedor?</Label>
              <Select value={formData.ventilacion} onValueChange={(value) => handleInputChange("ventilacion", value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Selecciona una opción" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buena">Buena</SelectItem>
                  <SelectItem value="regular">Regular</SelectItem>
                  <SelectItem value="mala">Mala</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">¿Cómo consideras el mobiliario del comedor?</Label>
              <Select value={formData.mobiliario} onValueChange={(value) => handleInputChange("mobiliario", value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Selecciona una opción" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buena">Buena</SelectItem>
                  <SelectItem value="regular">Regular</SelectItem>
                  <SelectItem value="mala">Mala</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">¿Cómo consideras la limpieza del salón comedor?</Label>
              <Select
                value={formData.limpiezaSalon}
                onValueChange={(value) => handleInputChange("limpiezaSalon", value)}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Selecciona una opción" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buena">Buena</SelectItem>
                  <SelectItem value="regular">Regular</SelectItem>
                  <SelectItem value="mala">Mala</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">¿Cómo consideras el sabor de los alimentos?</Label>
            <Select
              value={formData.saborAlimentos}
              onValueChange={(value) => handleInputChange("saborAlimentos", value)}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Selecciona una opción" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="muy-bueno">Muy bueno</SelectItem>
                <SelectItem value="bueno">Bueno</SelectItem>
                <SelectItem value="regular">Regular</SelectItem>
                <SelectItem value="malo">Malo</SelectItem>
                <SelectItem value="muy-malo">Muy malo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="menu" className="text-sm font-medium">
              ¿Qué te gustaría comer en el menú?
            </Label>
            <Textarea
              id="menu"
              placeholder="Comparte tus sugerencias para el menú..."
              value={formData.menuSugerencias}
              onChange={(e) => handleInputChange("menuSugerencias", e.target.value)}
              className="min-h-[80px] resize-none"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">En general, ¿qué mejorarías del servicio de comedor?</Label>
            <div className="space-y-2">
              {[
                "Limpieza",
                "Sabor",
                "Variedad del menú",
                "Tiempo de servicio",
                "Atención al cliente",
                "Temperatura de alimentos",
                "Porciones",
                "Precio",
                "Horarios",
                "Ambiente",
              ].map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <Checkbox
                    id={`mejora-${option}`}
                    checked={formData.mejoras.includes(option)}
                    onCheckedChange={(checked) => handleCheckboxChange("mejoras", option, checked as boolean)}
                  />
                  <Label htmlFor={`mejora-${option}`}>{option}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="calificacion" className="text-sm font-medium">
              En general, ¿cómo calificarías el servicio de comedor? *
            </Label>
            <Select
              value={formData.calificacionGeneral}
              onValueChange={(value) => handleInputChange("calificacionGeneral", value)}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Califica del 1 al 10" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="razon" className="text-sm font-medium">
              ¿Por qué?
            </Label>
            <Textarea
              id="razon"
              placeholder="Explica brevemente el motivo de tu calificación..."
              value={formData.razonCalificacion}
              onChange={(e) => handleInputChange("razonCalificacion", e.target.value)}
              className="min-h-[80px] resize-none"
            />
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              className="w-full h-12 text-base font-medium"
              disabled={!isFormValid || isSubmitting || hasSubmitted}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Enviando encuesta...
                </div>
              ) : hasSubmitted ? (
                "Encuesta enviada"
              ) : (
                <div className="flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  Enviar Encuesta
                </div>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
