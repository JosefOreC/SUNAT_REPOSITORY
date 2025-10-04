"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { getCurrentUser, logout, type User } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Users,
  FileText,
  DollarSign,
  FolderOpen,
  BarChart3,
  TrendingUp,
  Brain,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  UserCog,
  Search,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface MenuItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  description: string
}

const menuItems: MenuItem[] = [
  {
    title: "Inicio",
    href: "/dashboard",
    icon: Home,
    description: "Panel principal",
  },
  {
    title: "Gestión de Usuarios",
    href: "/dashboard/users",
    icon: Users,
    description: "Administrar usuarios del sistema",
  },
  {
    title: "Control de Contribuyentes",
    href: "/dashboard/taxpayers",
    icon: UserCog,
    description: "Registro y actualización de RUC",
  },
  {
    title: "Gestión de Declaraciones",
    href: "/dashboard/declarations",
    icon: FileText,
    description: "Declaraciones juradas",
  },
  {
    title: "Gestión de Cobranza",
    href: "/dashboard/collection",
    icon: DollarSign,
    description: "Notificaciones y seguimiento de deudas",
  },
  {
    title: "Consulta Estado Tributario",
    href: "/dashboard/tax-status",
    icon: Search,
    description: "Verificación de situación fiscal",
  },
  {
    title: "Gestión de Expedientes",
    href: "/dashboard/cases",
    icon: FolderOpen,
    description: "Seguimiento de casos",
  },
  {
    title: "Reportes Administrativos",
    href: "/dashboard/reports",
    icon: BarChart3,
    description: "Estadísticas y reportes",
  },
  {
    title: "Reportes Gerenciales",
    href: "/dashboard/executive-reports",
    icon: TrendingUp,
    description: "Dashboards estratégicos",
  },
  {
    title: "Predicción de Sobrecarga",
    href: "/dashboard/ml-prediction",
    icon: Brain,
    description: "Análisis predictivo ML",
  },
  {
    title: "Configuración",
    href: "/dashboard/settings",
    icon: Settings,
    description: "Ajustes del sistema",
  },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/")
    } else {
      setUser(currentUser)
    }
  }, [router])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!user) {
    return null
  }

  const initials = user.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
        <div className="flex h-16 items-center gap-4 px-4">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <div className="flex items-center gap-3">
            <Image src="/sunat-logo.png" alt="SUNAT" width={120} height={36} className="object-contain" priority />
            <div className="border-l pl-3 ml-1">
              <h1 className="text-sm font-semibold text-foreground">Oficina Zonal Huancayo</h1>
              <p className="text-xs text-muted-foreground">Sistema de Gestión Tributaria</p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="hidden md:flex flex-col items-start text-sm">
                    <span className="font-medium">{user.fullName}</span>
                    <span className="text-xs text-muted-foreground capitalize">{user.role}</span>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{user.fullName}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r bg-sidebar transition-transform duration-200 ease-in-out lg:translate-x-0 overflow-y-auto ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-4 border-b border-sidebar-border">
            <div className="flex items-center justify-center py-2">
              <Image
                src="/sunat-logo.png"
                alt="SUNAT"
                width={140}
                height={42}
                className="object-contain brightness-0 invert"
              />
            </div>
          </div>

          <nav className="space-y-1 p-4">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  }`}
                >
                  <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <div className="flex flex-col">
                    <span>{item.title}</span>
                    <span className="text-xs text-sidebar-foreground/60 mt-0.5">{item.description}</span>
                  </div>
                </Link>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
