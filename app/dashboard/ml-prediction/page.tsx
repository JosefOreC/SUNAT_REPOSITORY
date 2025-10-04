"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Brain, AlertTriangle, CheckCircle, TrendingUp, Users, Clock } from "lucide-react"
import { useState } from "react"

interface WorkerLoad {
  id: string
  name: string
  assignedTasks: number
  avgProcessingTime: number
  experienceLevel: "novato" | "intermedio" | "experto"
  errorRate: number
  overloadRisk: "bajo" | "medio" | "alto"
  recommendation: string
}

export default function MLPredictionPage() {
  const [workers] = useState<WorkerLoad[]>([
    {
      id: "1",
      name: "Juan Pérez García",
      assignedTasks: 28,
      avgProcessingTime: 12.5,
      experienceLevel: "experto",
      errorRate: 2.1,
      overloadRisk: "bajo",
      recommendation: "Rendimiento óptimo. Puede asumir tareas adicionales.",
    },
    {
      id: "2",
      name: "María Torres Vega",
      assignedTasks: 35,
      avgProcessingTime: 15.8,
      experienceLevel: "intermedio",
      errorRate: 4.5,
      overloadRisk: "medio",
      recommendation: "Monitorear carga. Considerar redistribución si aumenta.",
    },
    {
      id: "3",
      name: "Carlos Mendoza Ríos",
      assignedTasks: 42,
      avgProcessingTime: 18.2,
      experienceLevel: "intermedio",
      errorRate: 7.8,
      overloadRisk: "alto",
      recommendation: "Sobrecarga detectada. Redistribuir 10-12 tareas urgentemente.",
    },
    {
      id: "4",
      name: "Ana Ramírez Castro",
      assignedTasks: 22,
      avgProcessingTime: 16.5,
      experienceLevel: "novato",
      errorRate: 5.2,
      overloadRisk: "bajo",
      recommendation: "Carga adecuada para nivel de experiencia. Continuar capacitación.",
    },
    {
      id: "5",
      name: "Jorge Silva Huamán",
      assignedTasks: 38,
      avgProcessingTime: 14.2,
      experienceLevel: "experto",
      errorRate: 3.1,
      overloadRisk: "medio",
      recommendation: "Carga elevada pero manejable. Monitorear próximas 48 horas.",
    },
  ])

  const getRiskBadge = (risk: string) => {
    const config: Record<string, { variant: "default" | "secondary" | "destructive"; label: string }> = {
      bajo: { variant: "default", label: "Bajo" },
      medio: { variant: "secondary", label: "Medio" },
      alto: { variant: "destructive", label: "Alto" },
    }
    return config[risk] || config.bajo
  }

  const getExperienceBadge = (level: string) => {
    const config: Record<string, { variant: "default" | "secondary" | "outline"; label: string }> = {
      novato: { variant: "outline", label: "Novato" },
      intermedio: { variant: "secondary", label: "Intermedio" },
      experto: { variant: "default", label: "Experto" },
    }
    return config[level] || config.novato
  }

  const stats = {
    totalWorkers: workers.length,
    highRisk: workers.filter((w) => w.overloadRisk === "alto").length,
    mediumRisk: workers.filter((w) => w.overloadRisk === "medio").length,
    avgLoad: Math.round(workers.reduce((sum, w) => sum + w.assignedTasks, 0) / workers.length),
  }

  const modelMetrics = {
    accuracy: 94.2,
    precision: 92.8,
    recall: 91.5,
    lastTraining: "2025-03-01",
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Predicción de Sobrecarga Laboral</h1>
        <p className="text-muted-foreground mt-2">Análisis predictivo mediante Machine Learning</p>
      </div>

      {/* Model Info */}
      <Card className="border-primary/50 bg-primary/5">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-full p-3 bg-primary text-primary-foreground">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <CardTitle>Modelo de Predicción Activo</CardTitle>
              <CardDescription>Árbol de Decisión - Última actualización: {modelMetrics.lastTraining}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <p className="text-sm text-muted-foreground">Precisión</p>
              <p className="text-2xl font-bold">{modelMetrics.accuracy}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Precision</p>
              <p className="text-2xl font-bold">{modelMetrics.precision}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Recall</p>
              <p className="text-2xl font-bold">{modelMetrics.recall}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Confiabilidad</p>
              <p className="text-2xl font-bold text-green-600">Alta</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Personal Activo</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalWorkers}</div>
            <p className="text-xs text-muted-foreground mt-1">Trabajadores monitoreados</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Riesgo Alto</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.highRisk}</div>
            <p className="text-xs text-muted-foreground mt-1">Requieren atención inmediata</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Riesgo Medio</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.mediumRisk}</div>
            <p className="text-xs text-muted-foreground mt-1">Monitorear de cerca</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Carga Promedio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgLoad}</div>
            <p className="text-xs text-muted-foreground mt-1">Tareas por trabajador</p>
          </CardContent>
        </Card>
      </div>

      {/* Worker Analysis Table */}
      <Card>
        <CardHeader>
          <CardTitle>Análisis Individual de Carga Laboral</CardTitle>
          <CardDescription>Predicciones y recomendaciones en tiempo real</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Trabajador</TableHead>
                  <TableHead>Tareas Asignadas</TableHead>
                  <TableHead>Tiempo Promedio</TableHead>
                  <TableHead>Experiencia</TableHead>
                  <TableHead>Tasa Error</TableHead>
                  <TableHead>Riesgo</TableHead>
                  <TableHead>Recomendación</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workers.map((worker) => {
                  const riskInfo = getRiskBadge(worker.overloadRisk)
                  const expInfo = getExperienceBadge(worker.experienceLevel)
                  return (
                    <TableRow key={worker.id}>
                      <TableCell className="font-medium">{worker.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-mono">{worker.assignedTasks}</span>
                          <Progress value={(worker.assignedTasks / 50) * 100} className="w-16 h-2" />
                        </div>
                      </TableCell>
                      <TableCell>{worker.avgProcessingTime} min</TableCell>
                      <TableCell>
                        <Badge variant={expInfo.variant}>{expInfo.label}</Badge>
                      </TableCell>
                      <TableCell>{worker.errorRate}%</TableCell>
                      <TableCell>
                        <Badge variant={riskInfo.variant}>{riskInfo.label}</Badge>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm text-muted-foreground">{worker.recommendation}</p>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Acciones Recomendadas</CardTitle>
            <CardDescription>Basadas en el análisis predictivo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="rounded-full p-2 bg-red-100 text-red-600 h-fit">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Redistribución Urgente</p>
                  <p className="text-sm text-muted-foreground">
                    Carlos Mendoza tiene sobrecarga crítica. Redistribuir 10-12 tareas a Juan Pérez o Ana Ramírez.
                  </p>
                  <Button size="sm" className="mt-2">
                    Redistribuir Tareas
                  </Button>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="rounded-full p-2 bg-yellow-100 text-yellow-600 h-fit">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Monitoreo Preventivo</p>
                  <p className="text-sm text-muted-foreground">
                    María Torres y Jorge Silva están en riesgo medio. Revisar carga en las próximas 24-48 horas.
                  </p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Programar Revisión
                  </Button>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="rounded-full p-2 bg-green-100 text-green-600 h-fit">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Capacidad Disponible</p>
                  <p className="text-sm text-muted-foreground">
                    Juan Pérez tiene capacidad para asumir 8-10 tareas adicionales sin riesgo de sobrecarga.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Variables del Modelo</CardTitle>
            <CardDescription>Factores considerados en la predicción</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Número de tareas asignadas</span>
                  <span className="text-sm text-muted-foreground">Peso: 35%</span>
                </div>
                <Progress value={35} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Tiempo promedio de procesamiento</span>
                  <span className="text-sm text-muted-foreground">Peso: 25%</span>
                </div>
                <Progress value={25} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Nivel de experiencia</span>
                  <span className="text-sm text-muted-foreground">Peso: 20%</span>
                </div>
                <Progress value={20} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Tasa de errores</span>
                  <span className="text-sm text-muted-foreground">Peso: 15%</span>
                </div>
                <Progress value={15} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Horario de atención</span>
                  <span className="text-sm text-muted-foreground">Peso: 5%</span>
                </div>
                <Progress value={5} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
