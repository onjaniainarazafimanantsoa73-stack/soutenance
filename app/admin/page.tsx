"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/lib/contexts/auth-context"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Info } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Plus,
  Trash2,
  Users,
  Edit,
  GraduationCap,
  BookOpen,
  CreditCard,
  Activity,
  User2,
  UserPlus,
} from "lucide-react"
import type { User, CreateUserData, UpdateUserData } from "@/lib/types/user"

export default function AdminPage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <SidebarProvider>
        <AdminSidebar />
        <SidebarInset>
          <AdminDashboard />
        </SidebarInset>
      </SidebarProvider>
    </AuthGuard>
  )
}

function AdminDashboard() {
  const { user } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [newUser, setNewUser] = useState<CreateUserData>({
    email: "",
    name: "",
    address: "",
    phone: "",
    password: "",
    role: "secretary",
  })

  useEffect(() => {
    loadUsers()
  }, [])

  // Ajouter en haut dans AdminDashboard
const [viewUser, setViewUser] = useState<User | null>(null)
const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  const loadUsers = async () => {
    try {
      const response = await fetch("/api/users")
      const data = await response.json()
      setUsers(data.users)
    } catch (error) {
      console.error("[v0] Error loading users:", error)
    }
  }

  const handleCreateUser = async () => {
    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newUser, createdBy: user?.id }),
      })

      if (response.ok) {
        await loadUsers()
        setIsCreateDialogOpen(false)
        setNewUser({
          email: "",
          name: "",
          address: "",
          phone: "",
          password: "",
          role: "secretary",
        })
      } else {
        const data = await response.json()
        alert(data.error || "Erreur lors de la création")
      }
    } catch (error) {
      console.error("[v0] Error creating user:", error)
      alert("Erreur lors de la création de l'utilisateur")
    }
  }

  const handleUpdateUser = async () => {
    if (!editingUser) return
    try {
      const updates: UpdateUserData = {
        name: editingUser.name,
        email: editingUser.email,
        address: editingUser.address,
        phone: editingUser.phone,
        role: editingUser.role,
      }

      const response = await fetch(`/api/users/${editingUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        await loadUsers()
        setIsEditDialogOpen(false)
        setEditingUser(null)
      } else {
        const data = await response.json()
        alert(data.error || "Erreur lors de la mise à jour")
      }
    } catch (error) {
      console.error("[v0] Error updating user:", error)
      alert("Erreur lors de la mise à jour de l'utilisateur")
    }
  }

  const handleDeleteUser = async (userId: string) => {
    try {
      const response = await fetch(`/api/users/${userId}`, { method: "DELETE" })
      if (response.ok) await loadUsers()
    } catch (error) {
      console.error("[v0] Error deleting user:", error)
    }
  }

  const getRoleBadgeVariant = (role: string) =>
    role === "admin" ? "default" : "secondary"

  const stats = {
    students: 0,
    teachers: 0,
    courses: 0,
    payments: "0 Ar",
  }

  return (
    <>
      {/* Header modernisé */}
      <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b bg-background px-4">
        <h1 className="text-xl font-bold">Administration ASMIL Toliara</h1>
      </header>

      {/* Contenu principal */}
      <main className="flex-1 space-y-8 p-6 bg-muted/20 min-h-screen">
        {/* Section stats */}
<div className="flex gap-6 w-full">
  {[
    {
      title: "Total Utilisateurs",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
      value: users.length,
      subtitle: "Tous les comptes actifs",
    },
    {
      title: "Administrateurs",
      icon: User2,
      color: "bg-red-100 text-red-600",
      value: users.filter(u => u.role === "admin").length,
      subtitle: "Comptes administrateurs",
    },
    {
      title: "Secrétaires",
      icon: UserPlus,
      color: "bg-green-100 text-green-600",
      value: users.filter(u => u.role === "secretary").length,
      subtitle: "Comptes secrétaires",
    },
  ].map((stat, i) => (
    <Card key={i} className="flex-1 border-none shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
        <div className={`rounded-lg p-2 ${stat.color}`}>
          <stat.icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-start gap-2">
        <div className="text-3xl font-bold">{stat.value}</div>
        <div className="text-sm text-gray-500">{stat.subtitle}</div>
      </CardContent>
    </Card>
  ))}
</div>



        {/* Table utilisateurs */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Gestion des utilisateurs</CardTitle>
              <CardDescription>Créer, modifier et supprimer des comptes</CardDescription>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Nouvel Utilisateur
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                // Contenu du dialogue de création d'utilisateur
                    <DialogHeader>
                      <DialogTitle>Créer un nouvel utilisateur</DialogTitle>
                      <DialogDescription>Ajoutez un nouveau compte utilisateur au système</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nom complet</Label>
                        <Input
                          id="name"
                          placeholder="Jean Dupont"
                          value={newUser.name}
                          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Adresse email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="jean@asmil-toliara.mg"
                          value={newUser.email}
                          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">Adresse</Label>
                        <Input
                          id="address"
                          placeholder="Toliara, Madagascar"
                          value={newUser.address}
                          onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Numéro de téléphone</Label>
                        <Input
                          id="phone"
                          placeholder="+261 34 00 000 00"
                          value={newUser.phone}
                          onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">Mot de passe</Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="••••••••"
                          value={newUser.password}
                          onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role">Rôle</Label>
                        <Select
                          value={newUser.role}
                          onValueChange={(value: "admin" | "secretary") => setNewUser({ ...newUser, role: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="secretary">Secrétaire</SelectItem>
                            <SelectItem value="admin">Administrateur</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                        Annuler
                      </Button>
                      <Button onClick={handleCreateUser}>Créer</Button>
                    </div>
                  </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Rôle</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">{u.name}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{u.phone}</TableCell>
                    <TableCell>
                      <Badge variant={getRoleBadgeVariant(u.role)}>
                        {u.role === "admin" ? "Administrateur" : "Secrétaire"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                        setViewUser(u)
                        setIsViewDialogOpen(true)
                        }}
                        >
                        <Info className={`w-4 h-4 ${u.role === "admin" ? "text-red-600" : "text-green-600"}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingUser(u)
                          setIsEditDialogOpen(true)
                        }}
                      >
                        <Edit className="w-4 h-4 text-blue-600" />

                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm" disabled={u.id === user?.id}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
                            <AlertDialogDescription>
                              Êtes-vous sûr de vouloir supprimer l'utilisateur <strong>{u.name}</strong> ? Cette
                              action est irréversible.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteUser(u.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Supprimer
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
      {/* Dialogue modification utilisateur */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Modifier l'utilisateur</DialogTitle>
            <DialogDescription>Modifiez les informations de l'utilisateur</DialogDescription>
          </DialogHeader>
          {editingUser && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nom complet</Label>
                <Input
                  id="edit-name"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-email">Adresse email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-address">Adresse</Label>
                <Input
                  id="edit-address"
                  value={editingUser.address}
                  onChange={(e) => setEditingUser({ ...editingUser, address: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Numéro de téléphone</Label>
                <Input
                  id="edit-phone"
                  value={editingUser.phone}
                  onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-role">Rôle</Label>
                <Select
                  value={editingUser.role}
                  onValueChange={(value: "admin" | "secretary") => setEditingUser({ ...editingUser, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="secretary">Secrétaire</SelectItem>
                    <SelectItem value="admin">Administrateur</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleUpdateUser}>Enregistrer</Button>
          </div>
        </DialogContent>
      </Dialog>
      {/* Dialogue vue rapide utilisateur */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
  <DialogContent className="max-w-md">
    <DialogHeader>
      <DialogTitle>Informations utilisateur</DialogTitle>
      <DialogDescription>Vue rapide des informations de l'utilisateur</DialogDescription>
    </DialogHeader>
    {viewUser && (
      <div className="space-y-4 py-4">
        <div><strong>Nom :</strong> {viewUser.name}</div>
        <div><strong>Email :</strong> {viewUser.email}</div>
        <div><strong>Téléphone :</strong> {viewUser.phone}</div>
        <div><strong>Adresse :</strong> {viewUser.address}</div>
        <div><strong>Rôle :</strong> {viewUser.role === "admin" ? "Administrateur" : "Secrétaire"}</div>
      </div>
    )}
    <div className="flex justify-end">
      <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>Fermer</Button>
    </div>
  </DialogContent>
</Dialog>

    </>
  )
}
