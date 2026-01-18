"use client"

import Link from "next/link"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ShoppingCart, Bell, User, LogOut, Store, LayoutDashboard, Bird, Menu } from "lucide-react"

export function Header() {
  const { currentUser, isAuthenticated, logout, switchRole, cart } = useAppStore()

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  const NavLinks = () => (
    <>
      <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
        Home
      </Link>
      <Link href="/shops" className="text-sm font-medium hover:text-primary transition-colors">
        Shops
      </Link>
      <Link href="/birds" className="text-sm font-medium hover:text-primary transition-colors">
        Birds
      </Link>
    </>
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <div className="flex flex-col gap-6 mt-6">
                <Link href="/" className="flex items-center gap-2">
                  <Bird className="h-6 w-6 text-primary" />
                  <span className="font-bold">Khan Brothers Birds</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  <NavLinks />
                </nav>
                <div className="border-t pt-4">
                  <p className="text-xs text-muted-foreground mb-2">Demo: Quick Login</p>
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => switchRole("customer")}
                      className="justify-start"
                    >
                      <User className="mr-2 h-4 w-4" />
                      Customer
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => switchRole("shop_owner")}
                      className="justify-start"
                    >
                      <Store className="mr-2 h-4 w-4" />
                      Shop Owner
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => switchRole("admin")} className="justify-start">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Admin
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="flex items-center gap-2">
            <Bird className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold hidden sm:inline">Khan Brothers Birds</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Demo Role Switcher - Desktop */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
                Demo: Switch Role
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Quick Login As</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => switchRole("customer")}>
                <User className="mr-2 h-4 w-4" />
                Customer
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchRole("shop_owner")}>
                <Store className="mr-2 h-4 w-4" />
                Shop Owner
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchRole("admin")}>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Admin
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {isAuthenticated && (
            <>
              <Link href="/cart" className="relative">
                <Button variant="ghost" size="icon">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <Bell className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={currentUser?.avatar || "/placeholder.svg"} alt={currentUser?.name} />
                      <AvatarFallback>{currentUser?.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{currentUser?.name}</p>
                      <p className="text-xs text-muted-foreground">{currentUser?.email}</p>
                      <Badge variant="secondary" className="w-fit text-xs capitalize">
                        {currentUser?.role?.replace("_", " ")}
                      </Badge>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {currentUser?.role === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {currentUser?.role === "shop_owner" && (
                    <DropdownMenuItem asChild>
                      <Link href="/shop-dashboard">
                        <Store className="mr-2 h-4 w-4" />
                        Shop Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link href="/orders">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}

          {!isAuthenticated && (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
