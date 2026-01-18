"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { mockShops } from "@/lib/mock-data"
import { useAppStore } from "@/lib/store"
import { Camera, Save } from "lucide-react"

export default function ShopSettingsPage() {
  const { currentUser } = useAppStore()
  const { toast } = useToast()

  const shop = mockShops.find((s) => s.ownerId === currentUser?.id)

  const [shopData, setShopData] = useState({
    name: shop?.name || "",
    description: shop?.description || "",
    address: shop?.address || "",
    city: shop?.city || "",
    phone: shop?.phone || "",
    email: shop?.email || "",
    homeDeliveryEnabled: shop?.homeDeliveryEnabled || false,
  })

  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast({
      title: "Settings Saved",
      description: "Your shop settings have been updated successfully",
    })
    setIsSaving(false)
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Shop Settings</h1>
        <p className="text-muted-foreground">Manage your shop profile and preferences</p>
      </div>

      {/* Shop Logo & Cover */}
      <Card>
        <CardHeader>
          <CardTitle>Shop Branding</CardTitle>
          <CardDescription>Update your shop logo and cover image</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarImage src={shop?.logo || "/placeholder.svg"} />
                <AvatarFallback>{shop?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div>
              <h4 className="font-medium">Shop Logo</h4>
              <p className="text-sm text-muted-foreground">Recommended: 200x200px, PNG or JPG</p>
            </div>
          </div>
          <div>
            <Label className="mb-2 block">Cover Image</Label>
            <div className="h-32 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
              {shop?.coverImage ? (
                <img src={shop.coverImage || "/placeholder.svg"} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <span className="text-muted-foreground">No cover image</span>
              )}
            </div>
            <Button variant="outline" size="sm" className="mt-2 bg-transparent">
              Change Cover
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Shop Details */}
      <Card>
        <CardHeader>
          <CardTitle>Shop Details</CardTitle>
          <CardDescription>Basic information about your shop</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Shop Name</Label>
            <Input
              id="name"
              value={shopData.name}
              onChange={(e) => setShopData({ ...shopData, name: e.target.value })}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={shopData.description}
              onChange={(e) => setShopData({ ...shopData, description: e.target.value })}
              className="mt-1"
              rows={4}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={shopData.address}
                onChange={(e) => setShopData({ ...shopData, address: e.target.value })}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={shopData.city}
                onChange={(e) => setShopData({ ...shopData, city: e.target.value })}
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
          <CardDescription>How customers can reach you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={shopData.phone}
                onChange={(e) => setShopData({ ...shopData, phone: e.target.value })}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={shopData.email}
                onChange={(e) => setShopData({ ...shopData, email: e.target.value })}
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Delivery Options</CardTitle>
          <CardDescription>Configure delivery settings for your shop</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div>
              <Label htmlFor="delivery">Home Delivery</Label>
              <p className="text-sm text-muted-foreground">Enable home delivery option for customers</p>
            </div>
            <Switch
              id="delivery"
              checked={shopData.homeDeliveryEnabled}
              onCheckedChange={(checked) => setShopData({ ...shopData, homeDeliveryEnabled: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} disabled={isSaving} className="gap-2">
        <Save className="h-4 w-4" />
        {isSaving ? "Saving..." : "Save Changes"}
      </Button>
    </div>
  )
}
