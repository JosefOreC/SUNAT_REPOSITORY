import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, DollarSign, AlertCircle, CheckCircle, Clock, BarChart3 } from "lucide-react"

export default function DashboardPage() {
  const stats = [
    {
      title: "Contribuyentes Activos",
      value: "12,458",
      change: "+5.2%",
      icon: Users,
      trend: "up",
    },
    {
      title: "Declaraciones del Mes",
      value: "3,247",
      change: "+12.3%",
      icon: FileText,
      trend: "up",
    },
    {
      title: "Recaudación Mensual",
      value: "S/ 8.5M",
      change: "+8.1%",
      icon: DollarSign,
      trend: "up",
    },
    {
      title: "Casos Pendientes",
      value: "156",
      change: "-3.2%",
      icon: Clock,
      trend: "down",
    },
  ]

  const recentActivity = [
    {
      type: "success",
      message: "Declaración procesada correctamente",
      time: "Hace 5 minutos",
      icon: CheckCircle,
    },
    {
      type: "warning",
      message: "Alerta de sobrecarga en módulo de cobranza",
      time: "Hace 15 minutos",
      icon: AlertCircle,
    },
    {
      type: "success",
      message: "Nuevo contribuyente registrado",
      time: "Hace 1 hora",
      icon: CheckCircle,
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Panel Principal</h1>
        <p className="text-muted-foreground mt-2">Bienvenido al Sistema de Gestión Tributaria de SUNAT Huancayo</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs ${stat.trend === "up" ? "text-green-600" : "text-red-600"} mt-1`}>
                  {stat.change} desde el mes anterior
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>Últimas acciones en el sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon
                return (
                  <div key={index} className="flex items-start gap-3">
                    <div
                      className={`rounded-full p-2 ${
                        activity.type === "success" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Resumen de Operaciones</CardTitle>
            <CardDescription>Estadísticas del día</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Atenciones realizadas</span>
                <span className="text-lg font-bold">247</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Tiempo promedio de atención</span>
                <span className="text-lg font-bold">8.5 min</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Tasa de resolución</span>
                <span className="text-lg font-bold">94.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Personal activo</span>
                <span className="text-lg font-bold">18/22</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Access */}
      <Card>
        <CardHeader>
          <CardTitle>Accesos Rápidos</CardTitle>
          <CardDescription>Módulos más utilizados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button className="flex flex-col items-center gap-2 rounded-lg border p-4 hover:bg-accent transition-colors">
              <Users className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium">Contribuyentes</span>
            </button>
            <button className="flex flex-col items-center gap-2 rounded-lg border p-4 hover:bg-accent transition-colors">
              <FileText className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium">Declaraciones</span>
            </button>
            <button className="flex flex-col items-center gap-2 rounded-lg border p-4 hover:bg-accent transition-colors">
              <DollarSign className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium">Cobranza</span>
            </button>
            <button className="flex flex-col items-center gap-2 rounded-lg border p-4 hover:bg-accent transition-colors">
              <BarChart3 className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium">Reportes</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
