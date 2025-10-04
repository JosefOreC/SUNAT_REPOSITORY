"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, CheckCircle, XCircle, Clock, Search } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Declaration {
  id: string
  ruc: string
  businessName: string
  period: string
  type: "monthly" | "annual"
  formType: string
  amount: number
  status: "pending" | "approved" | "rejected"
  submissionDate: string
}

export default function DeclarationsPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const [declarations, setDeclarations] = useState<Declaration[]>([
    {
      id: "1",
      ruc: "20123456789",
      businessName: "Comercial Los Andes S.A.C.",
      period: "2025-02",
      type: "monthly",
      formType: "PDT 621",
      amount: 15420.5,
      status: "approved",
      submissionDate: "2025-03-10",
    },
    {
      id: "2",
      ruc: "20987654321",
      businessName: "Distribuidora Central E.I.R.L.",
      period: "2025-02",
      type: "monthly",
      formType: "PDT 621",
      amount: 8750.0,
      status: "pending",
      submissionDate: "2025-03-12",
    },
    {
      id: "3",
      ruc: "20456789123",
      businessName: "Servicios Integrales del Centro S.A.",
      period: "2024",
      type: "annual",
      formType: "PDT 702",
      amount: 125000.0,
      status: "approved",
      submissionDate: "2025-03-05",
    },
    {
      id: "4",
      ruc: "20123456789",
      businessName: "Comercial Los Andes S.A.C.",
      period: "2025-01",
      type: "monthly",
      formType: "PDT 621",
      amount: 14200.0,
      status: "rejected",
      submissionDate: "2025-02-08",
    },
  ])

  const [formData, setFormData] = useState({
    ruc: "",
    businessName: "",
    period: "",
    type: "monthly" as "monthly" | "annual",
    formType: "",
    amount: "",
    status: "pending" as "pending" | "approved" | "rejected",
  })

  const filteredDeclarations = declarations.filter((declaration) => {
    const matchesSearch =
      declaration.ruc.includes(searchTerm) ||
      declaration.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      declaration.formType.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || declaration.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newDeclaration: Declaration = {
      id: String(declarations.length + 1),
      ruc: formData.ruc,
      businessName: formData.businessName,
      period: formData.period,
      type: formData.type,
      formType: formData.formType,
      amount: Number.parseFloat(formData.amount),
      status: formData.status,
      submissionDate: new Date().toISOString().split("T")[0],
    }

    setDeclarations([...declarations, newDeclaration])
    toast({
      title: "Declaración registrada",
      description: "La declaración se ha procesado correctamente.",
    })

    setIsDialogOpen(false)
    setFormData({
      ruc: "",
      businessName: "",
      period: "",
      type: "monthly",
      formType: "",
      amount: "",
      status: "pending",
    })
  }

  const handleStatusChange = (id: string, newStatus: "pending" | "approved" | "rejected") => {
    setDeclarations(declarations.map((d) => (d.id === id ? { ...d, status: newStatus } : d)))
    toast({
      title: "Estado actualizado",
      description: `La declaración ha sido ${newStatus === "approved" ? "aprobada" : newStatus === "rejected" ? "rechazada" : "marcada como pendiente"}.`,
    })
  }

  const getStatusBadge = (status: string) => {
    const config: Record<
      string,
      { variant: "default" | "secondary" | "destructive"; label: string; icon: React.ReactNode }
    > = {
      pending: {
        variant: "secondary",
        label: "Pendiente",
        icon: <Clock className="h-3 w-3 mr-1" />,
      },
      approved: {
        variant: "default",
        label: "Aprobada",
        icon: <CheckCircle className="h-3 w-3 mr-1" />,
      },
      rejected: {
        variant: "destructive",
        label: "Rechazada",
        icon: <XCircle className="h-3 w-3 mr-1" />,
      },
    }
    return config[status] || config.pending
  }

  const stats = {
    total: declarations.length,
    pending: declarations.filter((d) => d.status === "pending").length,
    approved: declarations.filter((d) => d.status === "approved").length,
    rejected: declarations.filter((d) => d.status === "rejected").length,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestión de Declaraciones</h1>
        <p className="text-muted-foreground mt-2">Recepción, validación y procesamiento de declaraciones juradas</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Declaraciones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Aprobadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rechazadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <CardTitle>Declaraciones Juradas</CardTitle>
              <CardDescription>Gestión de declaraciones mensuales y anuales</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Nueva Declaración
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <form onSubmit={handleSubmit}>
                  <DialogHeader>
                    <DialogTitle>Nueva Declaración</DialogTitle>
                    <DialogDescription>Registra una nueva declaración jurada</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="ruc">RUC</Label>
                        <Input
                          id="ruc"
                          value={formData.ruc}
                          onChange={(e) => setFormData({ ...formData, ruc: e.target.value })}
                          placeholder="20123456789"
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="period">Período</Label>
                        <Input
                          id="period"
                          type="month"
                          value={formData.period}
                          onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="businessName">Razón Social</Label>
                      <Input
                        id="businessName"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="type">Tipo</Label>
                        <Select
                          value={formData.type}
                          onValueChange={(value: "monthly" | "annual") => setFormData({ ...formData, type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="monthly">Mensual</SelectItem>
                            <SelectItem value="annual">Anual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="formType">Formulario</Label>
                        <Select
                          value={formData.formType}
                          onValueChange={(value) => setFormData({ ...formData, formType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="PDT 621">PDT 621 - IGV Renta</SelectItem>
                            <SelectItem value="PDT 702">PDT 702 - Renta Anual</SelectItem>
                            <SelectItem value="PDT 617">PDT 617 - Otras Retenciones</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="amount">Monto (S/)</Label>
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">Registrar Declaración</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por RUC, razón social o formulario..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los estados</SelectItem>
                  <SelectItem value="pending">Pendientes</SelectItem>
                  <SelectItem value="approved">Aprobadas</SelectItem>
                  <SelectItem value="rejected">Rechazadas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>RUC</TableHead>
                    <TableHead>Razón Social</TableHead>
                    <TableHead>Período</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Formulario</TableHead>
                    <TableHead className="text-right">Monto</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDeclarations.map((declaration) => {
                    const statusInfo = getStatusBadge(declaration.status)
                    return (
                      <TableRow key={declaration.id}>
                        <TableCell className="font-mono font-medium">{declaration.ruc}</TableCell>
                        <TableCell>{declaration.businessName}</TableCell>
                        <TableCell>{declaration.period}</TableCell>
                        <TableCell className="capitalize">
                          {declaration.type === "monthly" ? "Mensual" : "Anual"}
                        </TableCell>
                        <TableCell>{declaration.formType}</TableCell>
                        <TableCell className="text-right font-mono">
                          S/ {declaration.amount.toLocaleString("es-PE", { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusInfo.variant} className="flex items-center w-fit">
                            {statusInfo.icon}
                            {statusInfo.label}
                          </Badge>
                        </TableCell>
                        <TableCell>{declaration.submissionDate}</TableCell>
                        <TableCell className="text-right">
                          {declaration.status === "pending" && (
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleStatusChange(declaration.id, "approved")}
                              >
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleStatusChange(declaration.id, "rejected")}
                              >
                                <XCircle className="h-4 w-4 text-red-600" />
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
