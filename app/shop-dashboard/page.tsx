"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DollarSign, Package, Bird, Star, TrendingUp, ArrowRight } from "lucide-react"
import { mockOrders, mockBirds, mockShops, mockReviews } from "@/lib/mock-data"
import { useAppStore } from "@/lib/store"
import Link from "next/link"

export default function ShopDashboardPage() {
  const { currentUser } = useAppStore()

  // Get shop data for current user
  const shop = mockShops.find((s) => s.ownerId === currentUser?.id)
  const shopOrders = mockOrders.filter((o) => o.shopId === shop?.id)
  const shopBirds = mockBirds.filter((b) => b.shopId === shop?.id)
  const shopReviews = mockReviews.filter((r) => r.shopId === shop?.id)

  // Calculate stats
  const totalRevenue = shopOrders.reduce((sum, order) => sum + order.subtotal, 0)
  const totalCommission = shopOrders.reduce((sum, order) => sum + order.commission, 0)
  const netRevenue = totalRevenue - totalCommission
  const pendingOrders = shopOrders.filter((o) => o.status === "pending" || o.status === "confirmed").length

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const recentOrders = shopOrders.slice(0, 5)

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  }

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {currentUser?.name}!</h1>
          <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your shop today.</p>
        </div>
        <Link href="/shop-dashboard/birds/new">
          <Button className="gap-2">
            <Bird className="h-4 w-4" />
            Add New Bird
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">{formatPrice(totalRevenue)}</p>
                <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +12% from last month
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
                <p className="text-sm text-muted-foreground">Listed Birds</p>
                <p className="text-2xl font-bold">{shopBirds.length}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  {shopBirds.filter((b) => b.isAvailable).length} available
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Bird className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Shop Rating</p>
                <p className="text-2xl font-bold">{shop?.rating || 0}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  {shopReviews.length} reviews
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Star className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Commission Info */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Platform Commission (2%)</p>
              <p className="text-muted-foreground text-sm mt-1">
                Total commission paid: {formatPrice(totalCommission)} | Net earnings: {formatPrice(netRevenue)}
              </p>
            </div>
            <Button variant="outline" size="sm">
              View Breakdown
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Link href="/shop-dashboard/orders">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No orders yet</p>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div>
                      <p className="font-medium text-sm">Order #{order.id}</p>
                      <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">{formatPrice(order.total)}</p>
                      <Badge className={`text-xs ${statusColors[order.status]}`}>{order.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Performing Birds */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Top Birds</CardTitle>
            <Link href="/shop-dashboard/birds">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {shopBirds.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No birds listed yet</p>
            ) : (
              <div className="space-y-4">
                {shopBirds.slice(0, 5).map((bird) => (
                  <div key={bird.id} className="flex items-center gap-3 py-2 border-b last:border-0">
                    <img
                      src={bird.images[0] || "/placeholder.svg"}
                      alt={bird.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{bird.name}</p>
                      <p className="text-xs text-muted-foreground">{bird.species}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">{formatPrice(bird.price)}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {bird.rating}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Reviews */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Reviews</CardTitle>
          <Link href="/shop-dashboard/reviews">
            <Button variant="ghost" size="sm" className="gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {shopReviews.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No reviews yet</p>
          ) : (
            <div className="space-y-4">
              {shopReviews.slice(0, 3).map((review) => {
                const bird = mockBirds.find((b) => b.id === review.birdId)
                return (
                  <div key={review.id} className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{review.customerName}</span>
                        <span className="text-xs text-muted-foreground">on {bird?.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
