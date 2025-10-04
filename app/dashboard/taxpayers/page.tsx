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
import { Plus, Pencil, Eye, Search } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Taxpayer {
  id: string
  ruc: string
  businessName: string
  legalRepresentative: string
  email: string
  phone: string
  address: string
  status: "active" | "suspended" | "inactive"
  registrationDate: string
}

export default function TaxpayersPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTaxpayer, setEditingTaxpayer] = useState<Taxpayer | null>(null)

  const [taxpayers, setTaxpayers] = useState<Taxpayer[]>([
    {
      id: "1",
      ruc: "20123456789",
      businessName: "Comercial Los Andes S.A.C.",
      legalRepresentative: "Carlos Mendoza Ríos",
      email: "contacto@losandes.com",
      phone: "064-231456",
      address: "Jr. Real 456, Huancayo",
      status: "active",
      registrationDate: "2023-05-15",
    },
    {
      id: "2",
      ruc: "20987654321",
      businessName: "Distribuidora Central E.I.R.L.",
      legalRepresentative: "María Torres Vega",
      email: "info@distcentral.com",
      phone: "064-245678",
      address: "Av. Ferrocarril 789, Huancayo",
      status: "active",
      registrationDate: "2023-08-22",
    },
    {
      id: "3",
      ruc: "20456789123",
      businessName: "Servicios Integrales del Centro S.A.",
      legalRepresentative: "Jorge Ramírez Castro",
      email: "servicios@sicentro.com",
      phone: "064-256789",
      address: "Jr. Huancas 234, Huancayo",
      status: "suspended",
      registrationDate: "2022-11-10",
    },
  ])

  const [formData, setFormData] = useState({
    ruc: "",
    businessName: "",
    legalRepresentative: "",
    email: "",
    phone: "",
    address: "",
    status: "active" as "active" | "suspended" | "inactive",
  })

  const filteredTaxpayers = taxpayers.filter(
    (taxpayer) =>
      taxpayer.ruc.includes(searchTerm) ||
      taxpayer.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      taxpayer.legalRepresentative.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingTaxpayer) {
      setTaxpayers(taxpayers.map((t) => (t.id === editingTaxpayer.id ? { ...t, ...formData } : t)))
      toast({
        title: "Contribuyente actualizado",
        description: "Los datos del contribuyente se han actualizado correctamente.",
      })
    } else {
      const newTaxpayer: Taxpayer = {
        id: String(taxpayers.length + 1),
        ...formData,
        registrationDate: new Date().toISOString().split("T")[0],
      }
      setTaxpayers([...taxpayers, newTaxpayer])
      toast({
        title: "Contribuyente registrado",
        description: "El nuevo contribuyente se ha registrado correctamente.",
      })
    }

    setIsDialogOpen(false)
    setEditingTaxpayer(null)
    setFormData({
      ruc: "",
      businessName: "",
      legalRepresentative: "",
      email: "",
      phone: "",
      address: "",
      status: "active",
    })
  }

  const handleEdit = (taxpayer: Taxpayer) => {
    setEditingTaxpayer(taxpayer)
    setFormData({
      ruc: taxpayer.ruc,
      businessName: taxpayer.businessName,
      legalRepresentative: taxpayer.legalRepresentative,
      email: taxpayer.email,
      phone: taxpayer.phone,
      address: taxpayer.address,
      status: taxpayer.status,
    })
    setIsDialogOpen(true)
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive"; label: string }> = {
      active: { variant: "default", label: "Activo" },
      suspended: { variant: "destructive", label: "Suspendido" },
      inactive: { variant: "secondary", label: "Inactivo" },
    }
    return variants[status] || { variant: "secondary", label: status }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Control de Contribuyentes</h1>
        <p className="text-muted-foreground mt-2">Registro y actualización de RUC</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <CardTitle>Contribuyentes Registrados</CardTitle>
              <CardDescription>Gestión de contribuyentes y RUC</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setEditingTaxpayer(null)
                    setFormData({
                      ruc: "",
                      businessName: "",
                      legalRepresentative: "",
                      email: "",
                      phone: "",
                      address: "",
                      status: "active",
                    })
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Nuevo Contribuyente
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <form onSubmit={handleSubmit}>
                  <DialogHeader>
                    <DialogTitle>{editingTaxpayer ? "Editar Contribuyente" : "Nuevo Contribuyente"}</DialogTitle>
                    <DialogDescription>
                      {editingTaxpayer
                        ? "Actualiza los datos del contribuyente"
                        : "Completa los datos del nuevo contribuyente"}
                    </DialogDescription>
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
                          maxLength={11}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="status">Estado</Label>
                        <Select
                          value={formData.status}
                          onValueChange={(value: "active" | "suspended" | "inactive") =>
                            setFormData({ ...formData, status: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Activo</SelectItem>
                            <SelectItem value="suspended">Suspendido</SelectItem>
                            <SelectItem value="inactive">Inactivo</SelectItem>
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
                    <div className="grid gap-2">
                      <Label htmlFor="legalRepresentative">Representante Legal</Label>
                      <Input
                        id="legalRepresentative"
                        value={formData.legalRepresentative}
                        onChange={(e) => setFormData({ ...formData, legalRepresentative: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="email">Correo Electrónico</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="address">Dirección</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">{editingTaxpayer ? "Actualizar" : "Registrar"}</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por RUC, razón social o representante..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>RUC</TableHead>
                  <TableHead>Razón Social</TableHead>
                  <TableHead>Representante Legal</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Fecha Registro</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTaxpayers.map((taxpayer) => {
                  const statusInfo = getStatusBadge(taxpayer.status)
                  return (
                    <TableRow key={taxpayer.id}>
                      <TableCell className="font-mono font-medium">{taxpayer.ruc}</TableCell>
                      <TableCell>{taxpayer.businessName}</TableCell>
                      <TableCell>{taxpayer.legalRepresentative}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{taxpayer.email}</div>
                          <div className="text-muted-foreground">{taxpayer.phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                      </TableCell>
                      <TableCell>{taxpayer.registrationDate}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(taxpayer)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
