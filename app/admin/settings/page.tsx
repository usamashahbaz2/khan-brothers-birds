"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { Save, Percent, Shield, Bell } from "lucide-react"

export default function AdminSettingsPage() {
  const { toast } = useToast()
  const [isSaving, setIsSaving] = useState(false)

  const [settings, setSettings] = useState({
    commissionRate: "2",
    minOrderAmount: "1000",
    maxOrderAmount: "500000",
    autoApproveShops: false,
    emailNotifications: true,
    smsNotifications: false,
    maintenanceMode: false,
  })

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast({
      title: "Settings Saved",
      description: "Platform settings have been updated successfully",
    })
    setIsSaving(false)
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Platform Settings</h1>
        <p className="text-muted-foreground">Configure platform-wide settings</p>
      </div>

      {/* Commission Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Percent className="h-5 w-5 text-primary" />
            <CardTitle>Commission Settings</CardTitle>
          </div>
          <CardDescription>Configure platform commission rates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="commission">Commission Rate (%)</Label>
            <Input
              id="commission"
              type="number"
              value={settings.commissionRate}
              onChange={(e) => setSettings({ ...settings, commissionRate: e.target.value })}
              className="mt-1 max-w-xs"
            />
            <p className="text-xs text-muted-foreground mt-1">Percentage charged on each sale</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minOrder">Minimum Order Amount (PKR)</Label>
              <Input
                id="minOrder"
                type="number"
                value={settings.minOrderAmount}
                onChange={(e) => setSettings({ ...settings, minOrderAmount: e.target.value })}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="maxOrder">Maximum Order Amount (PKR)</Label>
              <Input
                id="maxOrder"
                type="number"
                value={settings.maxOrderAmount}
                onChange={(e) => setSettings({ ...settings, maxOrderAmount: e.target.value })}
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shop Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <CardTitle>Shop Management</CardTitle>
          </div>
          <CardDescription>Configure shop approval settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div>
              <Label htmlFor="autoApprove">Auto-Approve New Shops</Label>
              <p className="text-sm text-muted-foreground">Automatically approve new shop registrations</p>
            </div>
            <Switch
              id="autoApprove"
              checked={settings.autoApproveShops}
              onCheckedChange={(checked) => setSettings({ ...settings, autoApproveShops: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle>Notifications</CardTitle>
          </div>
          <CardDescription>Configure platform notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div>
              <Label htmlFor="emailNotif">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Send email notifications for important events</p>
            </div>
            <Switch
              id="emailNotif"
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
            />
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div>
              <Label htmlFor="smsNotif">SMS Notifications</Label>
              <p className="text-sm text-muted-foreground">Send SMS notifications for orders</p>
            </div>
            <Switch
              id="smsNotif"
              checked={settings.smsNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, smsNotifications: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Maintenance Mode */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>Critical platform settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-destructive/10 rounded-lg">
            <div>
              <Label htmlFor="maintenance" className="text-destructive">
                Maintenance Mode
              </Label>
              <p className="text-sm text-muted-foreground">Take the platform offline for maintenance</p>
            </div>
            <Switch
              id="maintenance"
              checked={settings.maintenanceMode}
              onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} disabled={isSaving} className="gap-2">
        <Save className="h-4 w-4" />
        {isSaving ? "Saving..." : "Save Settings"}
      </Button>
    </div>
  )
}
