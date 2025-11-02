import type { AuthUser } from "@/lib/types/user"
import pool from "./mysql"

// Fonction pour vérifier si on est côté serveur
const isServer = typeof window === "undefined"

// Fallback localStorage pour le développement sans MySQL
const STORAGE_KEY = "asmil_toliara_users"

function loadUsersFromLocalStorage(): AuthUser[] {
  if (typeof window === "undefined") return getDefaultUsers()
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }
  return getDefaultUsers()
}

function saveUsersToLocalStorage(users: AuthUser[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
  }
}

function getDefaultUsers(): AuthUser[] {
  return [
    {
      id: "1",
      email: "admin@asmil-toliara.mg",
      name: "Administrateur Principal",
      address: "Toliara, Madagascar",
      phone: "+261 34 00 000 00",
      role: "admin",
      password: "admin123",
      createdAt: new Date().toISOString(),
    },
  ]
}

export class Database {
  // Vérifie si MySQL est configuré
  private static async isMySQL(): Promise<boolean> {
    if (!isServer) return false
    try {
      await pool.query("SELECT 1")
      return true
    } catch {
      return false
    }
  }

  static async findUserByEmail(email: string): Promise<AuthUser | null> {
    if (await this.isMySQL()) {
      try {
        const [rows] = await pool.query<any[]>("SELECT * FROM personnel WHERE email = ?", [email])
        return rows.length > 0 ? this.mapRowToUser(rows[0]) : null
      } catch (error) {
        console.error("[v0] MySQL Error:", error)
        return null
      }
    }
    // Fallback localStorage
    const users = loadUsersFromLocalStorage()
    return users.find((u) => u.email === email) || null
  }

  static async findUserById(id: string): Promise<AuthUser | null> {
    if (await this.isMySQL()) {
      try {
        const [rows] = await pool.query<any[]>("SELECT * FROM personnel WHERE id = ?", [id])
        return rows.length > 0 ? this.mapRowToUser(rows[0]) : null
      } catch (error) {
        console.error("[v0] MySQL Error:", error)
        return null
      }
    }
    // Fallback localStorage
    const users = loadUsersFromLocalStorage()
    return users.find((u) => u.id === id) || null
  }

  static async createUser(userData: Omit<AuthUser, "id" | "createdAt">): Promise<AuthUser> {
    if (await this.isMySQL()) {
      try {
        const [result] = await pool.query<any>(
          "INSERT INTO personnel (nom_complet, adresse, email, telephone, role, password) VALUES (?, ?, ?, ?, ?, ?)",
          [userData.name, userData.address, userData.email, userData.phone, userData.role, userData.password],
        )
        const newUser: AuthUser = {
          id: result.insertId.toString(),
          ...userData,
          createdAt: new Date().toISOString(),
        }
        return newUser
      } catch (error) {
        console.error("[v0] MySQL Error:", error)
        throw error
      }
    }
    // Fallback localStorage
    const users = loadUsersFromLocalStorage()
    const newUser: AuthUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    saveUsersToLocalStorage(users)
    return newUser
  }

  static async getAllUsers(): Promise<AuthUser[]> {
    if (await this.isMySQL()) {
      try {
        const [rows] = await pool.query<any[]>("SELECT * FROM personnel ORDER BY created_at DESC")
        return rows.map((row) => this.mapRowToUser(row))
      } catch (error) {
        console.error("[v0] MySQL Error:", error)
        return []
      }
    }
    // Fallback localStorage
    return loadUsersFromLocalStorage()
  }

  static async deleteUser(id: string): Promise<boolean> {
    if (await this.isMySQL()) {
      try {
        const [result] = await pool.query<any>("DELETE FROM personnel WHERE id = ?", [id])
        return result.affectedRows > 0
      } catch (error) {
        console.error("[v0] MySQL Error:", error)
        return false
      }
    }
    // Fallback localStorage
    const users = loadUsersFromLocalStorage()
    const filteredUsers = users.filter((u) => u.id !== id)
    if (filteredUsers.length < users.length) {
      saveUsersToLocalStorage(filteredUsers)
      return true
    }
    return false
  }

  static async updateUser(id: string, updates: Partial<AuthUser>): Promise<AuthUser | null> {
    if (await this.isMySQL()) {
      try {
        const fields: string[] = []
        const values: any[] = []

        if (updates.name) {
          fields.push("nom_complet = ?")
          values.push(updates.name)
        }
        if (updates.address) {
          fields.push("adresse = ?")
          values.push(updates.address)
        }
        if (updates.email) {
          fields.push("email = ?")
          values.push(updates.email)
        }
        if (updates.phone) {
          fields.push("telephone = ?")
          values.push(updates.phone)
        }
        if (updates.role) {
          fields.push("role = ?")
          values.push(updates.role)
        }
        if (updates.password) {
          fields.push("password = ?")
          values.push(updates.password)
        }

        values.push(id)

        await pool.query(`UPDATE personnel SET ${fields.join(", ")} WHERE id = ?`, values)

        return await this.findUserById(id)
      } catch (error) {
        console.error("[v0] MySQL Error:", error)
        return null
      }
    }
    // Fallback localStorage
    const users = loadUsersFromLocalStorage()
    const userIndex = users.findIndex((u) => u.id === id)
    if (userIndex === -1) return null

    users[userIndex] = { ...users[userIndex], ...updates }
    saveUsersToLocalStorage(users)
    return users[userIndex]
  }

  private static mapRowToUser(row: any): AuthUser {
    return {
      id: row.id.toString(),
      email: row.email,
      name: row.nom_complet,
      address: row.adresse,
      phone: row.telephone,
      role: row.role,
      password: row.password,
      createdAt: row.created_at,
    }
  }
}
