export type UserRole = "admin" | "coordinator" | "auditor" | "staff"

export interface User {
  id: string
  username: string
  email: string
  role: UserRole
  fullName: string
}

// Mock authentication - in production, this would connect to a real backend
export async function login(username: string, password: string): Promise<User | null> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Mock users for demo
  const mockUsers: Record<string, { password: string; user: User }> = {
    admin: {
      password: "admin",
      user: {
        id: "1",
        username: "admin",
        email: "admin@sunat.gob.pe",
        role: "admin",
        fullName: "Administrador Sistema",
      },
    },
    josef: {
      password: "josef",
      user: {
        id: "2",
        username: "josef",
        email: "josef@sunat.gob.pe",
        role: "coordinator",
        fullName: "Coordinador General",
      },
    },
    alex: {
      password:"alex",
      user: {
        id: "3",
        username: "alex",
        email: "alex@sunat.gob.pe",
        role: "auditor",
        fullName: "Auditor Interno",
      },
    },
    
  }

  const userRecord = mockUsers[username]
  if (userRecord && userRecord.password === password) {
    return userRecord.user
  }

  return null
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("sunat_user")
  }
}

export function getCurrentUser(): User | null {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem("sunat_user")
    if (userStr) {
      try {
        return JSON.parse(userStr)
      } catch {
        return null
      }
    }
  }
  return null
}

export function saveUser(user: User) {
  if (typeof window !== "undefined") {
    localStorage.setItem("sunat_user", JSON.stringify(user))
  }
}
