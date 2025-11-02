import type { User, LoginCredentials, CreateUserData } from "@/lib/types/user"

const CURRENT_USER_KEY = "asmil_current_user"

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<User | null> {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      })

      if (!response.ok) {
        return null
      }

      const { user } = await response.json()

      // Stocker l'utilisateur dans localStorage pour la session
      if (typeof window !== "undefined") {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
      }

      return user
    } catch (error) {
      console.error("[v0] Login error:", error)
      return null
    }
  }

  static logout(): void {
    if (typeof window === "undefined") return
    localStorage.removeItem(CURRENT_USER_KEY)
  }

  static getCurrentUser(): User | null {
    if (typeof window === "undefined") return null
    const user = localStorage.getItem(CURRENT_USER_KEY)
    return user ? JSON.parse(user) : null
  }

  static async createUser(userData: CreateUserData, createdBy?: string): Promise<User | null> {
    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...userData, createdBy }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Erreur lors de la création de l'utilisateur")
      }

      const { user } = await response.json()
      return user
    } catch (error) {
      console.error("[v0] Create user error:", error)
      throw error
    }
  }

  static async getAllUsers(): Promise<User[]> {
    try {
      const response = await fetch("/api/users")

      if (!response.ok) {
        return []
      }

      const { users } = await response.json()
      return users
    } catch (error) {
      console.error("[v0] Get users error:", error)
      return []
    }
  }

  static async deleteUser(userId: string): Promise<boolean> {
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: "DELETE",
      })

      return response.ok
    } catch (error) {
      console.error("[v0] Delete user error:", error)
      return false
    }
  }
}
