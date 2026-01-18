"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockOrders, mockBirds, mockShops, mockReviews } from "@/lib/mock-data"
import { useAppStore } from "@/lib/store"
import { TrendingUp, TrendingDown, DollarSign, Package, Users, Eye } from "lucide-react"

export default function ShopAnalyticsPage() {
  const { currentUser } = useAppStore()

  const shop = mockShops.find((s) => s.ownerId === currentUser?.id)
  const shopOrders = mockOrders.filter((o) => o.shopId === shop?.id)
  const shopBirds = mockBirds.filter((b) => b.shopId === shop?.id)
  const shopReviews = mockReviews.filter((r) => r.shopId === shop?.id)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  // Calculate stats
  const totalRevenue = shopOrders.reduce((sum, o) => sum + o.subtotal, 0)
  const totalCommission = shopOrders.reduce((sum, o) => sum + o.commission, 0)
  const netRevenue = totalRevenue - totalCommission
  const avgOrderValue = shopOrders.length > 0 ? totalRevenue / shopOrders.length : 0

  // Monthly data (mock)
  const monthlyData = [
    { month: "Jan", revenue: 45000, orders: 3 },
    { month: "Feb", revenue: 62000, orders: 4 },
    { month: "Mar", revenue: 58000, orders: 5 },
    { month: "Apr", revenue: 85000, orders: 6 },
    { month: "May", revenue: 92000, orders: 7 },
    { month: "Jun", revenue: 120000, orders: 8 },
  ]

  const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue))

  // Top selling birds
  const birdSales = shopBirds
    .map((bird) => ({
      ...bird,
      totalSold: shopOrders.reduce(
        (sum, order) => sum + order.items.filter((item) => item.birdId === bird.id).reduce((s, i) => s + i.quantity, 0),
        0,
      ),
    }))
    .sort((a, b) => b.totalSold - a.totalSold)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">Track your shop performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Net Revenue</p>
                <p className="text-2xl font-bold">{formatPrice(netRevenue)}</p>
                <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +15% vs last month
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
                <p className="text-2xl font-bold">{shopOrders.length}</p>
                <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +8% vs last month
                </div>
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
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
                <p className="text-2xl font-bold">{formatPrice(avgOrderValue)}</p>
                <div className="flex items-center gap-1 text-sm text-yellow-600 mt-1">
                  <TrendingDown className="h-3 w-3" />
                  -2% vs last month
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Commission Paid</p>
                <p className="text-2xl font-bold">{formatPrice(totalCommission)}</p>
                <p className="text-sm text-muted-foreground mt-1">2% of sales</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Eye className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end gap-2">
            {monthlyData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-primary/80 rounded-t-lg transition-all hover:bg-primary"
                  style={{ height: `${(data.revenue / maxRevenue) * 200}px` }}
                />
                <span className="text-sm text-muted-foreground">{data.month}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Selling Birds */}
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Birds</CardTitle>
          </CardHeader>
          <CardContent>
            {birdSales.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No sales data yet</p>
            ) : (
              <div className="space-y-4">
                {birdSales.slice(0, 5).map((bird, idx) => (
                  <div key={bird.id} className="flex items-center gap-4">
                    <span className="text-lg font-bold text-muted-foreground w-6">{idx + 1}</span>
                    <img
                      src={bird.images[0] || "/placeholder.svg"}
                      alt={bird.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{bird.name}</p>
                      <p className="text-sm text-muted-foreground">{bird.species}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{bird.totalSold} sold</p>
                      <p className="text-sm text-muted-foreground">{formatPrice(bird.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {["delivered", "shipped", "confirmed", "pending", "cancelled"].map((status) => {
                const count = shopOrders.filter((o) => o.status === status).length
                const percentage = shopOrders.length > 0 ? (count / shopOrders.length) * 100 : 0
                const colors: Record<string, string> = {
                  delivered: "bg-green-500",
                  shipped: "bg-purple-500",
                  confirmed: "bg-blue-500",
                  pending: "bg-yellow-500",
                  cancelled: "bg-red-500",
                }

                return (
                  <div key={status}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm capitalize">{status}</span>
                      <span className="text-sm text-muted-foreground">{count} orders</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className={`h-full ${colors[status]} rounded-full`} style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
