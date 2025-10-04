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
import { Textarea } from "@/components/ui/textarea"
import { Plus, AlertCircle, CheckCircle, Clock, Search, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Debt {
  id: string
  ruc: string
  businessName: string
  debtType: string
  amount: number
  dueDate: string
  status: "pending" | "notified" | "paid" | "overdue"
  lastNotification?: string
  notes?: string
}

export default function CollectionPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isNotificationDialogOpen, setIsNotificationDialogOpen] = useState(false)
  const [selectedDebt, setSelectedDebt] = useState<Debt | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const [debts, setDebts] = useState<Debt[]>([
    {
      id: "1",
      ruc: "20123456789",
      businessName: "Comercial Los Andes S.A.C.",
      debtType: "IGV",
      amount: 5420.5,
      dueDate: "2025-03-15",
      status: "overdue",
      lastNotification: "2025-03-10",
    },
    {
      id: "2",
      ruc: "20987654321",
      businessName: "Distribuidora Central E.I.R.L.",
      debtType: "Renta",
      amount: 12750.0,
      dueDate: "2025-04-20",
      status: "pending",
    },
    {
      id: "3",
      ruc: "20456789123",
      businessName: "Servicios Integrales del Centro S.A.",
      debtType: "IGV",
      amount: 8200.0,
      dueDate: "2025-03-25",
      status: "notified",
      lastNotification: "2025-03-20",
    },
  ])

  const [formData, setFormData] = useState({
    ruc: "",
    businessName: "",
    debtType: "",
    amount: "",
    dueDate: "",
    notes: "",
  })

  const filteredDebts = debts.filter((debt) => {
    const matchesSearch =
      debt.ruc.includes(searchTerm) ||
      debt.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      debt.debtType.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || debt.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newDebt: Debt = {
      id: String(debts.length + 1),
      ruc: formData.ruc,
      businessName: formData.businessName,
      debtType: formData.debtType,
      amount: Number.parseFloat(formData.amount),
      dueDate: formData.dueDate,
      status: "pending",
      notes: formData.notes,
    }

    setDebts([...debts, newDebt])
    toast({
      title: "Deuda registrada",
      description: "La deuda se ha registrado correctamente en el sistema.",
    })

    setIsDialogOpen(false)
    setFormData({
      ruc: "",
      businessName: "",
      debtType: "",
      amount: "",
      dueDate: "",
      notes: "",
    })
  }

  const handleSendNotification = (debt: Debt) => {
    setSelectedDebt(debt)
    setIsNotificationDialogOpen(true)
  }

  const confirmNotification = () => {
    if (selectedDebt) {
      setDebts(
        debts.map((d) =>
          d.id === selectedDebt.id
            ? { ...d, status: "notified", lastNotification: new Date().toISOString().split("T")[0] }
            : d,
        ),
      )
      toast({
        title: "Notificación enviada",
        description: `Se ha enviado la notificación de cobranza a ${selectedDebt.businessName}.`,
      })
    }
    setIsNotificationDialogOpen(false)
    setSelectedDebt(null)
  }

  const handleMarkAsPaid = (id: string) => {
    setDebts(debts.map((d) => (d.id === id ? { ...d, status: "paid" } : d)))
    toast({
      title: "Pago registrado",
      description: "La deuda ha sido marcada como pagada.",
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
      notified: {
        variant: "default",
        label: "Notificado",
        icon: <Send className="h-3 w-3 mr-1" />,
      },
      paid: {
        variant: "default",
        label: "Pagado",
        icon: <CheckCircle className="h-3 w-3 mr-1" />,
      },
      overdue: {
        variant: "destructive",
        label: "Vencido",
        icon: <AlertCircle className="h-3 w-3 mr-1" />,
      },
    }
    return config[status] || config.pending
  }

  const stats = {
    total: debts.reduce((sum, d) => sum + d.amount, 0),
    pending: debts.filter((d) => d.status === "pending" || d.status === "notified").length,
    overdue: debts.filter((d) => d.status === "overdue").length,
    paid: debts.filter((d) => d.status === "paid").length,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestión de Cobranza</h1>
        <p className="text-muted-foreground mt-2">Notificaciones y seguimiento de deudas tributarias</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Deuda Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">S/ {stats.total.toLocaleString("es-PE")}</div>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Vencidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.overdue}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pagadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.paid}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <CardTitle>Registro de Deudas</CardTitle>
              <CardDescription>Seguimiento y notificación de obligaciones tributarias</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Registrar Deuda
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <form onSubmit={handleSubmit}>
                  <DialogHeader>
                    <DialogTitle>Registrar Nueva Deuda</DialogTitle>
                    <DialogDescription>Ingresa los datos de la obligación tributaria</DialogDescription>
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
                        <Label htmlFor="debtType">Tipo de Deuda</Label>
                        <Select
                          value={formData.debtType}
                          onValueChange={(value) => setFormData({ ...formData, debtType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="IGV">IGV</SelectItem>
                            <SelectItem value="Renta">Renta</SelectItem>
                            <SelectItem value="Essalud">Essalud</SelectItem>
                            <SelectItem value="Multa">Multa</SelectItem>
                          </SelectContent>
                        </Select>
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
                      <div className="grid gap-2">
                        <Label htmlFor="dueDate">Fecha de Vencimiento</Label>
                        <Input
                          id="dueDate"
                          type="date"
                          value={formData.dueDate}
                          onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="notes">Notas</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Observaciones adicionales..."
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">Registrar</Button>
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
                  placeholder="Buscar por RUC, razón social o tipo..."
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
                  <SelectItem value="notified">Notificados</SelectItem>
                  <SelectItem value="overdue">Vencidos</SelectItem>
                  <SelectItem value="paid">Pagados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>RUC</TableHead>
                    <TableHead>Razón Social</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead className="text-right">Monto</TableHead>
                    <TableHead>Vencimiento</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Última Notificación</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDebts.map((debt) => {
                    const statusInfo = getStatusBadge(debt.status)
                    return (
                      <TableRow key={debt.id}>
                        <TableCell className="font-mono font-medium">{debt.ruc}</TableCell>
                        <TableCell>{debt.businessName}</TableCell>
                        <TableCell>{debt.debtType}</TableCell>
                        <TableCell className="text-right font-mono">
                          S/ {debt.amount.toLocaleString("es-PE", { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell>{debt.dueDate}</TableCell>
                        <TableCell>
                          <Badge variant={statusInfo.variant} className="flex items-center w-fit">
                            {statusInfo.icon}
                            {statusInfo.label}
                          </Badge>
                        </TableCell>
                        <TableCell>{debt.lastNotification || "-"}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {debt.status !== "paid" && (
                              <>
                                <Button variant="ghost" size="sm" onClick={() => handleSendNotification(debt)}>
                                  <Send className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleMarkAsPaid(debt.id)}>
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                </Button>
                              </>
                            )}
                          </div>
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

      {/* Notification Dialog */}
      <Dialog open={isNotificationDialogOpen} onOpenChange={setIsNotificationDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enviar Notificación de Cobranza</DialogTitle>
            <DialogDescription>
              ¿Confirmas el envío de la notificación de cobranza a {selectedDebt?.businessName}?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">RUC:</span>
                <span className="font-mono font-medium">{selectedDebt?.ruc}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tipo de Deuda:</span>
                <span className="font-medium">{selectedDebt?.debtType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monto:</span>
                <span className="font-mono font-medium">
                  S/ {selectedDebt?.amount.toLocaleString("es-PE", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Vencimiento:</span>
                <span className="font-medium">{selectedDebt?.dueDate}</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNotificationDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmNotification}>Enviar Notificación</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
