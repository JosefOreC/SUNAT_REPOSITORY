"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye } from "lucide-react"

export default function CasesPage() {
  const cases = [
    {
      id: "EXP-2025-001",
      ruc: "20123456789",
      businessName: "Comercial Los Andes S.A.C.",
      type: "Fiscalización",
      status: "En proceso",
      createdAt: "2025-02-15",
    },
    {
      id: "EXP-2025-002",
      ruc: "20987654321",
      businessName: "Distribuidora Central E.I.R.L.",
      type: "Reclamo",
      status: "Resuelto",
      createdAt: "2025-01-20",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestión de Expedientes</h1>
        <p className="text-muted-foreground mt-2">Seguimiento digital de casos y resoluciones administrativas</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Expedientes Activos</CardTitle>
          <CardDescription>Lista de casos en seguimiento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Expediente</TableHead>
                  <TableHead>RUC</TableHead>
                  <TableHead>Razón Social</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cases.map((case_) => (
                  <TableRow key={case_.id}>
                    <TableCell className="font-mono font-medium">{case_.id}</TableCell>
                    <TableCell className="font-mono">{case_.ruc}</TableCell>
                    <TableCell>{case_.businessName}</TableCell>
                    <TableCell>{case_.type}</TableCell>
                    <TableCell>
                      <Badge variant={case_.status === "Resuelto" ? "default" : "secondary"}>{case_.status}</Badge>
                    </TableCell>
                    <TableCell>{case_.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
