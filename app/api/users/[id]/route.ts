import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/db/database"
import type { UpdateUserData } from "@/lib/types/user"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const updates: UpdateUserData = await request.json()

    // Vérifier si l'email est déjà utilisé par un autre utilisateur
    if (updates.email) {
      const existingUser = await Database.findUserByEmail(updates.email)
      if (existingUser && existingUser.id !== id) {
        return NextResponse.json({ error: "Cet email est déjà utilisé" }, { status: 409 })
      }
    }

    const updatedUser = await Database.updateUser(id, updates)

    if (!updatedUser) {
      return NextResponse.json({ error: "Utilisateur non trouvé" }, { status: 404 })
    }

    const { password, ...userWithoutPassword } = updatedUser

    return NextResponse.json({ user: userWithoutPassword }, { status: 200 })
  } catch (error) {
    console.error("[v0] Update user error:", error)
    return NextResponse.json({ error: "Erreur lors de la mise à jour de l'utilisateur" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const deleted = await Database.deleteUser(id)

    if (!deleted) {
      return NextResponse.json({ error: "Utilisateur non trouvé" }, { status: 404 })
    }

    return NextResponse.json({ message: "Utilisateur supprimé avec succès" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Delete user error:", error)
    return NextResponse.json({ error: "Erreur lors de la suppression de l'utilisateur" }, { status: 500 })
  }
}
