import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/db/database"

export async function GET(request: NextRequest) {
  try {
    // En production, récupérer l'ID depuis le token JWT ou la session
    const userId = request.headers.get("x-user-id")

    if (!userId) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
    }

    const user = await Database.findUserById(userId)

    if (!user) {
      return NextResponse.json({ error: "Utilisateur non trouvé" }, { status: 404 })
    }

    const { password, ...userWithoutPassword } = user

    return NextResponse.json({ user: userWithoutPassword }, { status: 200 })
  } catch (error) {
    console.error("[v0] Get current user error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération de l'utilisateur" }, { status: 500 })
  }
}
