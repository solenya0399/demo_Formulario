"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Utensils } from "lucide-react"

export function ThankYouPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm text-center">
        <CardHeader className="pb-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl text-balance text-green-700">¡Gracias por tu participación!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Utensils className="h-5 w-5 text-primary" />
              <span className="text-lg font-medium">Encuesta completada exitosamente</span>
            </div>
            <p className="text-muted-foreground text-pretty">
              Tu opinión es muy valiosa para nosotros. Hemos recibido tus comentarios y sugerencias sobre el servicio de
              comedor.
            </p>
            <p className="text-muted-foreground text-pretty">
              Trabajaremos en las mejoras necesarias para brindarte un mejor servicio.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
