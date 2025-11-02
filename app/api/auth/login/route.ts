import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/db/database"
import type { LoginCredentials } from "@/lib/types/user"

export async function POST(request: NextRequest) {
  try {
    const credentials: LoginCredentials = await request.json()

    // Validation
    if (!credentials.email || !credentials.password) {
      return NextResponse.json({ error: "Email et mot de passe requis" }, { status: 400 })
    }

    // Recherche de l'utilisateur
    const user = await Database.findUserByEmail(credentials.email)

    if (!user || user.password !== credentials.password) {
      return NextResponse.json({ error: "Email ou mot de passe incorrect" }, { status: 401 })
    }

    // Retourner l'utilisateur sans le mot de passe
    const { password, ...userWithoutPassword } = user

    return NextResponse.json({ user: userWithoutPassword }, { status: 200 })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Erreur lors de la connexion" }, { status: 500 })
  }
}
