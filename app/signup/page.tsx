"use client"

import type React from "react"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Bird, Mail, Lock, User, Phone, CheckCircle2, Store } from "lucide-react"

function SignupForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { switchRole } = useAppStore()
  const [accountType, setAccountType] = useState<"customer" | "shop_owner">("customer")
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  // Customer form state
  const [customerForm, setCustomerForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  })

  // Shop owner form state
  const [shopForm, setShopForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    shopName: "",
    shopCity: "",
    shopAddress: "",
    agreeTerms: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const type = searchParams.get("type")
    if (type === "shop_owner") {
      setAccountType("shop_owner")
    }
  }, [searchParams])

  const validateCustomerForm = () => {
    const newErrors: Record<string, string> = {}

    if (!customerForm.name) newErrors.name = "Name is required"
    if (!customerForm.email) newErrors.email = "Email is required"
    if (!customerForm.phone) newErrors.phone = "Phone is required"
    if (!customerForm.password) newErrors.password = "Password is required"
    if (customerForm.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    if (customerForm.password !== customerForm.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }
    if (!customerForm.agreeTerms) newErrors.agreeTerms = "You must agree to the terms"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateShopForm = () => {
    const newErrors: Record<string, string> = {}

    if (!shopForm.name) newErrors.name = "Name is required"
    if (!shopForm.email) newErrors.email = "Email is required"
    if (!shopForm.phone) newErrors.phone = "Phone is required"
    if (!shopForm.password) newErrors.password = "Password is required"
    if (shopForm.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    if (shopForm.password !== shopForm.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }
    if (!shopForm.shopName) newErrors.shopName = "Shop name is required"
    if (!shopForm.shopCity) newErrors.shopCity = "City is required"
    if (!shopForm.shopAddress) newErrors.shopAddress = "Address is required"
    if (!shopForm.agreeTerms) newErrors.agreeTerms = "You must agree to the terms"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleCustomerSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateCustomerForm()) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSuccess(true)
    setIsLoading(false)

    setTimeout(() => {
      switchRole("customer")
      router.push("/")
    }, 2000)
  }

  const handleShopSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateShopForm()) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSuccess(true)
    setIsLoading(false)
  }

  if (success && accountType === "shop_owner") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-8 pb-8">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Registration Submitted!</h2>
            <p className="text-muted-foreground mb-6">
              Your shop registration has been submitted for approval. Our team will review your application within 24-48
              hours.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              You will receive an email notification once your shop is approved.
            </p>
            <div className="space-y-2">
              <Button asChild className="w-full">
                <Link href="/">Return to Home</Link>
              </Button>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (success && accountType === "customer") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-8 pb-8">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Account Created!</h2>
            <p className="text-muted-foreground mb-4">
              Welcome to Khan Brothers Birds. Redirecting you to the store...
            </p>
            <div className="animate-pulse text-primary">Please wait...</div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12">
      <div className="w-full max-w-lg space-y-6">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <Bird className="h-10 w-10 text-primary" />
            <span className="text-2xl font-bold">Khan Brothers Birds</span>
          </Link>
          <p className="text-muted-foreground">Create your account to get started</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create Account</CardTitle>
            <CardDescription>Choose the type of account you want to create</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={accountType} onValueChange={(v) => setAccountType(v as "customer" | "shop_owner")}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="customer" className="gap-2">
                  <User className="h-4 w-4" />
                  Customer
                </TabsTrigger>
                <TabsTrigger value="shop_owner" className="gap-2">
                  <Store className="h-4 w-4" />
                  Shop Owner
                </TabsTrigger>
              </TabsList>

              <TabsContent value="customer">
                <form onSubmit={handleCustomerSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="c-name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="c-name"
                        placeholder="Your full name"
                        className="pl-10"
                        value={customerForm.name}
                        onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="c-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="c-email"
                        type="email"
                        placeholder="your@email.com"
                        className="pl-10"
                        value={customerForm.email}
                        onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="c-phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="c-phone"
                        placeholder="+92 3XX XXXXXXX"
                        className="pl-10"
                        value={customerForm.phone}
                        onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="c-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="c-password"
                          type="password"
                          placeholder="Create password"
                          className="pl-10"
                          value={customerForm.password}
                          onChange={(e) => setCustomerForm({ ...customerForm, password: e.target.value })}
                        />
                      </div>
                      {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="c-confirm">Confirm Password</Label>
                      <Input
                        id="c-confirm"
                        type="password"
                        placeholder="Confirm password"
                        value={customerForm.confirmPassword}
                        onChange={(e) => setCustomerForm({ ...customerForm, confirmPassword: e.target.value })}
                      />
                      {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword}</p>}
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="c-terms"
                      checked={customerForm.agreeTerms}
                      onCheckedChange={(checked) =>
                        setCustomerForm({ ...customerForm, agreeTerms: checked as boolean })
                      }
                    />
                    <Label htmlFor="c-terms" className="text-sm leading-tight cursor-pointer">
                      I agree to the{" "}
                      <Link href="/terms" className="text-primary hover:underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>
                  {errors.agreeTerms && <p className="text-xs text-destructive">{errors.agreeTerms}</p>}

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Creating Account..." : "Create Customer Account"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="shop_owner">
                <form onSubmit={handleShopSignup} className="space-y-4">
                  <div className="p-3 bg-muted rounded-lg mb-4">
                    <p className="text-sm text-muted-foreground">
                      Shop registrations require admin approval. You will be notified once your shop is approved.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="s-name">Your Name</Label>
                      <Input
                        id="s-name"
                        placeholder="Full name"
                        value={shopForm.name}
                        onChange={(e) => setShopForm({ ...shopForm, name: e.target.value })}
                      />
                      {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="s-phone">Phone Number</Label>
                      <Input
                        id="s-phone"
                        placeholder="+92 3XX XXXXXXX"
                        value={shopForm.phone}
                        onChange={(e) => setShopForm({ ...shopForm, phone: e.target.value })}
                      />
                      {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="s-email">Email</Label>
                    <Input
                      id="s-email"
                      type="email"
                      placeholder="your@email.com"
                      value={shopForm.email}
                      onChange={(e) => setShopForm({ ...shopForm, email: e.target.value })}
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="s-password">Password</Label>
                      <Input
                        id="s-password"
                        type="password"
                        placeholder="Create password"
                        value={shopForm.password}
                        onChange={(e) => setShopForm({ ...shopForm, password: e.target.value })}
                      />
                      {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="s-confirm">Confirm Password</Label>
                      <Input
                        id="s-confirm"
                        type="password"
                        placeholder="Confirm password"
                        value={shopForm.confirmPassword}
                        onChange={(e) => setShopForm({ ...shopForm, confirmPassword: e.target.value })}
                      />
                      {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword}</p>}
                    </div>
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Store className="h-4 w-4" />
                      Shop Information
                    </h4>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="s-shopname">Shop Name</Label>
                        <Input
                          id="s-shopname"
                          placeholder="Your shop name"
                          value={shopForm.shopName}
                          onChange={(e) => setShopForm({ ...shopForm, shopName: e.target.value })}
                        />
                        {errors.shopName && <p className="text-xs text-destructive">{errors.shopName}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="s-city">City</Label>
                        <Input
                          id="s-city"
                          placeholder="e.g., Lahore, Karachi, Islamabad"
                          value={shopForm.shopCity}
                          onChange={(e) => setShopForm({ ...shopForm, shopCity: e.target.value })}
                        />
                        {errors.shopCity && <p className="text-xs text-destructive">{errors.shopCity}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="s-address">Shop Address</Label>
                        <Input
                          id="s-address"
                          placeholder="Full shop address"
                          value={shopForm.shopAddress}
                          onChange={(e) => setShopForm({ ...shopForm, shopAddress: e.target.value })}
                        />
                        {errors.shopAddress && <p className="text-xs text-destructive">{errors.shopAddress}</p>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="s-terms"
                      checked={shopForm.agreeTerms}
                      onCheckedChange={(checked) => setShopForm({ ...shopForm, agreeTerms: checked as boolean })}
                    />
                    <Label htmlFor="s-terms" className="text-sm leading-tight cursor-pointer">
                      I agree to the{" "}
                      <Link href="/terms" className="text-primary hover:underline">
                        Terms of Service
                      </Link>
                      ,{" "}
                      <Link href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                      , and the 2% commission on sales
                    </Label>
                  </div>
                  {errors.agreeTerms && <p className="text-xs text-destructive">{errors.agreeTerms}</p>}

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Submitting Registration..." : "Register Shop for Approval"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="justify-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  )
}
