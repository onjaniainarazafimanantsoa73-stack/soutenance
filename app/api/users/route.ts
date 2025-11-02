import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/db/database"
import type { CreateUserData } from "@/lib/types/user"

// GET - Récupérer tous les utilisateurs
export async function GET(request: NextRequest) {
  try {
    const users = await Database.getAllUsers()

    // Retirer les mots de passe
    const usersWithoutPasswords = users.map(({ password, ...user }) => user)

    return NextResponse.json({ users: usersWithoutPasswords }, { status: 200 })
  } catch (error) {
    console.error("[v0] Get users error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des utilisateurs" }, { status: 500 })
  }
}

// POST - Créer un nouvel utilisateur
export async function POST(request: NextRequest) {
  try {
    const userData: CreateUserData & { createdBy?: string } = await request.json()

    if (
      !userData.email ||
      !userData.name ||
      !userData.password ||
      !userData.role ||
      !userData.address ||
      !userData.phone
    ) {
      return NextResponse.json({ error: "Tous les champs sont requis" }, { status: 400 })
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await Database.findUserByEmail(userData.email)
    if (existingUser) {
      return NextResponse.json({ error: "Un utilisateur avec cet email existe déjà" }, { status: 409 })
    }

    // Créer l'utilisateur
    const newUser = await Database.createUser({
      email: userData.email,
      name: userData.name,
      address: userData.address,
      phone: userData.phone,
      password: userData.password,
      role: userData.role,
      createdBy: userData.createdBy,
    })

    const { password, ...userWithoutPassword } = newUser

    return NextResponse.json({ user: userWithoutPassword }, { status: 201 })
  } catch (error) {
    console.error("[v0] Create user error:", error)
    return NextResponse.json({ error: "Erreur lors de la création de l'utilisateur" }, { status: 500 })
  }
}
