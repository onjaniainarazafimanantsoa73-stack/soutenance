export type UserRole = "admin" | "secretary"

export interface User {
  id: string
  email: string
  name: string
  address: string
  phone: string
  role: UserRole
  createdAt: string
  createdBy?: string
}

export interface AuthUser extends User {
  password: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface CreateUserData {
  email: string
  name: string
  address: string
  phone: string
  password: string
  role: UserRole
}

export interface UpdateUserData {
  email?: string
  name?: string
  address?: string
  phone?: string
  password?: string
  role?: UserRole
}
