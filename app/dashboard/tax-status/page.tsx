"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Search, CheckCircle } from "lucide-react"

export default function TaxStatusPage() {
  const [ruc, setRuc] = useState("")
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock result
    setResult({
      ruc: ruc,
      businessName: "Comercial Los Andes S.A.C.",
      status: "active",
      lastDeclaration: "2025-02",
      pendingDebts: 0,
      compliance: 98.5,
    })
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Consulta de Estado Tributario</h1>
        <p className="text-muted-foreground mt-2">Verificación de situación fiscal del contribuyente</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Buscar Contribuyente</CardTitle>
          <CardDescription>Ingresa el RUC para consultar el estado tributario</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="ruc">RUC</Label>
              <Input
                id="ruc"
                placeholder="20123456789"
                value={ruc}
                onChange={(e) => setRuc(e.target.value)}
                maxLength={11}
              />
            </div>
            <Button onClick={handleSearch} disabled={loading || ruc.length !== 11} className="mt-auto">
              <Search className="mr-2 h-4 w-4" />
              {loading ? "Consultando..." : "Consultar"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Resultado de la Consulta</CardTitle>
            <CardDescription>Información tributaria del contribuyente</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">RUC</p>
                  <p className="text-lg font-mono font-bold">{result.ruc}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Razón Social</p>
                  <p className="text-lg font-bold">{result.businessName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estado</p>
                  <Badge variant="default" className="mt-1">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Activo
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Última Declaración</p>
                  <p className="text-lg font-bold">{result.lastDeclaration}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Deudas Pendientes</p>
                  <p className="text-lg font-bold">S/ {result.pendingDebts.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cumplimiento Tributario</p>
                  <p className="text-lg font-bold text-green-600">{result.compliance}%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
