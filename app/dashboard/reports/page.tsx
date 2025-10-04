"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Download, FileText, TrendingUp, Users, DollarSign } from "lucide-react"
import { useState } from "react"

export default function ReportsPage() {
  const [period, setPeriod] = useState("month")

  const declarationsData = [
    { month: "Ene", aprobadas: 245, rechazadas: 12, pendientes: 8 },
    { month: "Feb", aprobadas: 289, rechazadas: 15, pendientes: 11 },
    { month: "Mar", aprobadas: 312, rechazadas: 9, pendientes: 6 },
  ]

  const collectionData = [
    { month: "Ene", recaudado: 7.2, pendiente: 1.8 },
    { month: "Feb", recaudado: 8.1, pendiente: 1.5 },
    { month: "Mar", recaudado: 8.5, pendiente: 1.2 },
  ]

  const taxpayersByType = [
    { name: "Persona Jurídica", value: 8450, color: "#3b82f6" },
    { name: "Persona Natural", value: 3120, color: "#10b981" },
    { name: "Régimen Especial", value: 888, color: "#f59e0b" },
  ]

  const attentionData = [
    { day: "Lun", atenciones: 42 },
    { day: "Mar", atenciones: 38 },
    { day: "Mié", atenciones: 45 },
    { day: "Jue", atenciones: 51 },
    { day: "Vie", atenciones: 48 },
  ]

  const handleExport = (reportType: string) => {
    console.log(`Exportando reporte: ${reportType}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Reportes Administrativos</h1>
          <p className="text-muted-foreground mt-2">Estadísticas de atención, fiscalización y recaudación</p>
        </div>
        <div className="flex gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Última semana</SelectItem>
              <SelectItem value="month">Último mes</SelectItem>
              <SelectItem value="quarter">Último trimestre</SelectItem>
              <SelectItem value="year">Último año</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => handleExport("general")}>
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Declaraciones</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">913</div>
            <p className="text-xs text-green-600 mt-1">+12.3% vs mes anterior</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recaudación</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">S/ 8.5M</div>
            <p className="text-xs text-green-600 mt-1">+8.1% vs mes anterior</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contribuyentes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,458</div>
            <p className="text-xs text-green-600 mt-1">+5.2% vs mes anterior</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa Aprobación</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96.8%</div>
            <p className="text-xs text-green-600 mt-1">+2.1% vs mes anterior</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Declaraciones por Estado</CardTitle>
            <CardDescription>Últimos 3 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={declarationsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="aprobadas" fill="#10b981" name="Aprobadas" />
                <Bar dataKey="rechazadas" fill="#ef4444" name="Rechazadas" />
                <Bar dataKey="pendientes" fill="#f59e0b" name="Pendientes" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recaudación Mensual</CardTitle>
            <CardDescription>Millones de soles</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={collectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="recaudado" stroke="#10b981" strokeWidth={2} name="Recaudado" />
                <Line type="monotone" dataKey="pendiente" stroke="#ef4444" strokeWidth={2} name="Pendiente" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contribuyentes por Tipo</CardTitle>
            <CardDescription>Distribución actual</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taxpayersByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: any) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {taxpayersByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Atenciones Diarias</CardTitle>
            <CardDescription>Última semana</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attentionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="atenciones" fill="#3b82f6" name="Atenciones" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Reportes Rápidos</CardTitle>
          <CardDescription>Genera reportes específicos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Button
              variant="outline"
              className="h-auto flex-col items-start p-4 bg-transparent"
              onClick={() => handleExport("declarations")}
            >
              <FileText className="h-6 w-6 mb-2 text-primary" />
              <span className="font-semibold">Reporte de Declaraciones</span>
              <span className="text-xs text-muted-foreground mt-1">Detalle de declaraciones procesadas</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto flex-col items-start p-4 bg-transparent"
              onClick={() => handleExport("collection")}
            >
              <DollarSign className="h-6 w-6 mb-2 text-primary" />
              <span className="font-semibold">Reporte de Recaudación</span>
              <span className="text-xs text-muted-foreground mt-1">Análisis de ingresos tributarios</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto flex-col items-start p-4 bg-transparent"
              onClick={() => handleExport("taxpayers")}
            >
              <Users className="h-6 w-6 mb-2 text-primary" />
              <span className="font-semibold">Reporte de Contribuyentes</span>
              <span className="text-xs text-muted-foreground mt-1">Estadísticas de contribuyentes</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
