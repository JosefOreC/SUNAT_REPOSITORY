"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Settings, Bell, Shield, Database, Users } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configuración del Sistema</h1>
        <p className="text-muted-foreground mt-2">Ajustes y preferencias del sistema</p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Settings className="h-5 w-5" />
              <div>
                <CardTitle>Configuración General</CardTitle>
                <CardDescription>Ajustes básicos del sistema</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Modo Oscuro</Label>
                <p className="text-sm text-muted-foreground">Activar tema oscuro</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Actualizaciones Automáticas</Label>
                <p className="text-sm text-muted-foreground">Actualizar datos en tiempo real</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5" />
              <div>
                <CardTitle>Notificaciones</CardTitle>
                <CardDescription>Configurar alertas y notificaciones</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Alertas de Sobrecarga</Label>
                <p className="text-sm text-muted-foreground">Notificar cuando se detecte sobrecarga</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Recordatorios de Vencimiento</Label>
                <p className="text-sm text-muted-foreground">Alertas de fechas límite</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5" />
              <div>
                <CardTitle>Seguridad</CardTitle>
                <CardDescription>Configuración de seguridad y accesos</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="session-timeout">Tiempo de sesión (minutos)</Label>
              <Input id="session-timeout" type="number" defaultValue="30" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Autenticación de Dos Factores</Label>
                <p className="text-sm text-muted-foreground">Seguridad adicional para el inicio de sesión</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5" />
              <div>
                <CardTitle>Base de Datos</CardTitle>
                <CardDescription>Mantenimiento y respaldos</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Respaldo Automático</Label>
                <p className="text-sm text-muted-foreground">Realizar respaldos diarios</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Button variant="outline">Realizar Respaldo Manual</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5" />
              <div>
                <CardTitle>Equipo de Desarrollo</CardTitle>
                <CardDescription>Sistema desarrollado por</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b">
                <div>
                  <p className="font-medium">Angulo Gonzales, Diego Gabriel</p>
                  <p className="text-sm text-muted-foreground">Desarrollador</p>
                </div>
                <span className="text-sm font-mono text-muted-foreground">76436134</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b">
                <div>
                  <p className="font-medium">Ore Campos, Josef Pablo</p>
                  <p className="text-sm text-muted-foreground">Desarrollador</p>
                </div>
                <span className="text-sm font-mono text-muted-foreground">71660137</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">Zorrilla Apumayta, Alex Jesús</p>
                  <p className="text-sm text-muted-foreground">Desarrollador</p>
                </div>
                <span className="text-sm font-mono text-muted-foreground">71076691</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-muted-foreground">Sistema de Modernización SUNAT Huancayo</p>
              <p className="text-xs text-muted-foreground mt-1">Versión 1.0.0 - {new Date().getFullYear()}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
