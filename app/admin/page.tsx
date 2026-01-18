"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DollarSign, Store, Users, Package, TrendingUp, ArrowRight, AlertCircle } from "lucide-react"
import { mockOrders, mockShops, mockUsers, mockBirds } from "@/lib/mock-data"
import Link from "next/link"

export default function AdminDashboardPage() {
  // Calculate platform-wide stats
  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0)
  const totalCommission = mockOrders.reduce((sum, order) => sum + order.commission, 0)
  const totalOrders = mockOrders.length
  const pendingOrders = mockOrders.filter((o) => o.status === "pending").length
  const totalShops = mockShops.filter((s) => s.isApproved).length
  const pendingShops = mockShops.filter((s) => !s.isApproved).length
  const totalCustomers = mockUsers.filter((u) => u.role === "customer").length
  const totalBirds = mockBirds.length

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const recentOrders = mockOrders.slice(0, 5)
  const pendingApprovals = mockShops.filter((s) => !s.isApproved)

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Platform Overview</h1>
        <p className="text-muted-foreground">Monitor and manage the Khan Brothers Birds marketplace</p>
      </div>

      {/* Alert for Pending Approvals */}
      {pendingShops > 0 && (
        <div className="flex items-center gap-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertCircle className="h-5 w-5 text-yellow-600" />
          <div className="flex-1">
            <p className="font-medium text-yellow-800">
              {pendingShops} shop{pendingShops > 1 ? "s" : ""} pending approval
            </p>
            <p className="text-sm text-yellow-700">Review and approve new shop registrations</p>
          </div>
          <Link href="/admin/shops">
            <Button variant="outline" size="sm" className="bg-transparent border-yellow-300 text-yellow-800">
              Review Now
            </Button>
          </Link>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Platform Commission</p>
                <p className="text-2xl font-bold text-green-600">{formatPrice(totalCommission)}</p>
                <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  2% of {formatPrice(totalRevenue)}
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold">{totalOrders}</p>
                <div className="flex items-center gap-1 text-sm text-yellow-600 mt-1">{pendingOrders} pending</div>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Shops</p>
                <p className="text-2xl font-bold">{totalShops}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  {totalBirds} birds listed
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Store className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Customers</p>
                <p className="text-2xl font-bold">{totalCustomers}</p>
                <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +5 this week
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => {
                const shop = mockShops.find((s) => s.id === order.shopId)
                const customer = mockUsers.find((u) => u.id === order.customerId)
                return (
                  <div key={order.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div>
                      <p className="font-medium text-sm">Order #{order.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {customer?.name} → {shop?.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">{formatPrice(order.total)}</p>
                      <Badge className={`text-xs ${statusColors[order.status]}`}>{order.status}</Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Pending Shop Approvals */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Pending Approvals</CardTitle>
            <Link href="/admin/shops">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {pendingApprovals.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No pending approvals</p>
            ) : (
              <div className="space-y-4">
                {pendingApprovals.map((shop) => {
                  const owner = mockUsers.find((u) => u.id === shop.ownerId)
                  return (
                    <div key={shop.id} className="flex items-center gap-4 py-2 border-b last:border-0">
                      <img
                        src={shop.logo || "/placeholder.svg"}
                        alt={shop.name}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{shop.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {owner?.name} • {shop.city}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="bg-transparent">
                          View
                        </Button>
                        <Button size="sm">Approve</Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Shops */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Shops</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockShops
              .filter((s) => s.isApproved)
              .sort((a, b) => b.totalSales - a.totalSales)
              .slice(0, 5)
              .map((shop, idx) => {
                const shopOrders = mockOrders.filter((o) => o.shopId === shop.id)
                const shopRevenue = shopOrders.reduce((sum, o) => sum + o.total, 0)

                return (
                  <div key={shop.id} className="flex items-center gap-4">
                    <span className="text-lg font-bold text-muted-foreground w-6">{idx + 1}</span>
                    <img
                      src={shop.logo || "/placeholder.svg"}
                      alt={shop.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{shop.name}</p>
                      <p className="text-sm text-muted-foreground">{shop.city}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatPrice(shopRevenue)}</p>
                      <p className="text-sm text-muted-foreground">{shop.totalSales} sales</p>
                    </div>
                  </div>
                )
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
