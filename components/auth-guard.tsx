"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"
import type { UserRole } from "@/lib/types"

interface AuthGuardProps {
  children: React.ReactNode
  allowedRoles?: UserRole[]
  redirectTo?: string
}

export function AuthGuard({ children, allowedRoles, redirectTo = "/login" }: AuthGuardProps) {
  const router = useRouter()
  const { isAuthenticated, currentUser } = useAppStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push(redirectTo)
      return
    }

    if (allowedRoles && currentUser && !allowedRoles.includes(currentUser.role)) {
      // Redirect based on user role
      if (currentUser.role === "admin") {
        router.push("/admin")
      } else if (currentUser.role === "shop_owner") {
        router.push("/shop-dashboard")
      } else {
        router.push("/")
      }
    }
  }, [isAuthenticated, currentUser, allowedRoles, redirectTo, router])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Redirecting to login...</div>
      </div>
    )
  }

  if (allowedRoles && currentUser && !allowedRoles.includes(currentUser.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Access denied. Redirecting...</div>
      </div>
    )
  }

  return <>{children}</>
}
