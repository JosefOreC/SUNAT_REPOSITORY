"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Download, TrendingUp, TrendingDown, Activity } from "lucide-react"
import { useState } from "react"

export default function ExecutiveReportsPage() {
  const [period, setPeriod] = useState("year")

  const revenueData = [
    { month: "Ene", actual: 7.2, objetivo: 7.0, anterior: 6.8 },
    { month: "Feb", actual: 8.1, objetivo: 7.5, anterior: 7.2 },
    { month: "Mar", actual: 8.5, objetivo: 8.0, anterior: 7.5 },
    { month: "Abr", actual: 9.2, objetivo: 8.5, anterior: 8.1 },
    { month: "May", actual: 9.8, objetivo: 9.0, anterior: 8.7 },
    { month: "Jun", actual: 10.5, objetivo: 9.5, anterior: 9.2 },
  ]

  const efficiencyData = [
    { area: "Atención", actual: 94, objetivo: 90 },
    { area: "Procesamiento", actual: 88, objetivo: 85 },
    { area: "Recaudación", actual: 92, objetivo: 90 },
    { area: "Fiscalización", actual: 86, objetivo: 80 },
  ]

  const kpis = [
    {
      title: "Crecimiento Recaudación",
      value: "+12.5%",
      change: "+2.3%",
      trend: "up",
      description: "vs trimestre anterior",
    },
    {
      title: "Eficiencia Operativa",
      value: "92.3%",
      change: "+4.1%",
      trend: "up",
      description: "Promedio general",
    },
    {
      title: "Tiempo Promedio Atención",
      value: "8.5 min",
      change: "-1.2 min",
      trend: "up",
      description: "Reducción significativa",
    },
    {
      title: "Satisfacción Contribuyente",
      value: "4.6/5",
      change: "+0.3",
      trend: "up",
      description: "Encuestas de satisfacción",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Reportes Gerenciales</h1>
          <p className="text-muted-foreground mt-2">Dashboards estratégicos para la toma de decisiones</p>
        </div>
        <div className="flex gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="quarter">Trimestre</SelectItem>
              <SelectItem value="semester">Semestre</SelectItem>
              <SelectItem value="year">Año</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              {kpi.trend === "up" ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className={`text-xs mt-1 ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                {kpi.change} {kpi.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid gap-6 lg:grid-cols-1">
        <Card>
          <CardHeader>
            <CardTitle>Evolución de Recaudación</CardTitle>
            <CardDescription>Comparativa con objetivos y año anterior (Millones S/)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorObjetivo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorActual)"
                  name="Recaudación Actual"
                />
                <Area
                  type="monotone"
                  dataKey="objetivo"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorObjetivo)"
                  name="Objetivo"
                />
                <Area
                  type="monotone"
                  dataKey="anterior"
                  stroke="#94a3b8"
                  fill="none"
                  strokeDasharray="5 5"
                  name="Año Anterior"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Indicadores de Eficiencia por Área</CardTitle>
            <CardDescription>Comparativa con objetivos institucionales (%)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={efficiencyData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="area" type="category" />
                <Tooltip />
                <Legend />
                <Bar dataKey="actual" fill="#10b981" name="Actual" />
                <Bar dataKey="objetivo" fill="#3b82f6" name="Objetivo" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Strategic Insights */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Insights Estratégicos</CardTitle>
            <CardDescription>Análisis y recomendaciones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="rounded-full p-2 bg-green-100 text-green-600 h-fit">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">Superación de objetivos</p>
                  <p className="text-sm text-muted-foreground">
                    La recaudación ha superado los objetivos en un 12.5% durante el último trimestre.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="rounded-full p-2 bg-blue-100 text-blue-600 h-fit">
                  <Activity className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">Mejora en eficiencia</p>
                  <p className="text-sm text-muted-foreground">
                    El tiempo promedio de atención se ha reducido en 1.2 minutos, mejorando la experiencia del
                    contribuyente.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="rounded-full p-2 bg-yellow-100 text-yellow-600 h-fit">
                  <Activity className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">Área de oportunidad</p>
                  <p className="text-sm text-muted-foreground">
                    El área de fiscalización puede optimizarse para alcanzar el 90% de eficiencia.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Proyecciones</CardTitle>
            <CardDescription>Estimaciones para el próximo trimestre</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Recaudación Proyectada</span>
                  <span className="text-sm font-bold">S/ 32.5M</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">85% de confianza</p>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Nuevos Contribuyentes</span>
                  <span className="text-sm font-bold">+850</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: "78%" }} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">78% de confianza</p>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Eficiencia Operativa</span>
                  <span className="text-sm font-bold">94.5%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: "92%" }} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">92% de confianza</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
