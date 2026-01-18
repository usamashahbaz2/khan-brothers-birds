"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DollarSign, TrendingUp, Store, Calendar } from "lucide-react"
import { mockOrders, mockShops } from "@/lib/mock-data"

export default function AdminCommissionsPage() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  // Calculate commission data per shop
  const shopCommissions = mockShops
    .filter((s) => s.isApproved)
    .map((shop) => {
      const shopOrders = mockOrders.filter((o) => o.shopId === shop.id)
      const totalRevenue = shopOrders.reduce((sum, o) => sum + o.subtotal, 0)
      const totalCommission = shopOrders.reduce((sum, o) => sum + o.commission, 0)
      return {
        shop,
        orders: shopOrders.length,
        revenue: totalRevenue,
        commission: totalCommission,
      }
    })
    .sort((a, b) => b.commission - a.commission)

  const totalCommission = mockOrders.reduce((sum, o) => sum + o.commission, 0)
  const totalRevenue = mockOrders.reduce((sum, o) => sum + o.subtotal, 0)
  const paidCommissions = mockOrders.filter((o) => o.paymentStatus === "paid").reduce((sum, o) => sum + o.commission, 0)
  const pendingCommissions = totalCommission - paidCommissions

  // Monthly commission data
  const monthlyData = [
    { month: "January", commission: 1200, orders: 15 },
    { month: "February", commission: 1850, orders: 22 },
    { month: "March", commission: 1560, orders: 18 },
    { month: "April", commission: 2340, orders: 28 },
    { month: "May", commission: 2890, orders: 35 },
    { month: "June", commission: 3900, orders: 45 },
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Commission Management</h1>
        <p className="text-muted-foreground">Track platform earnings from 2% commission per sale</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Commission</p>
                <p className="text-2xl font-bold text-green-600">{formatPrice(totalCommission)}</p>
                <p className="text-xs text-muted-foreground mt-1">2% of {formatPrice(totalRevenue)}</p>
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
                <p className="text-sm text-muted-foreground">Collected</p>
                <p className="text-2xl font-bold">{formatPrice(paidCommissions)}</p>
                <p className="text-xs text-muted-foreground mt-1">From paid orders</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{formatPrice(pendingCommissions)}</p>
                <p className="text-xs text-muted-foreground mt-1">Awaiting payment</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Shops</p>
                <p className="text-2xl font-bold">{shopCommissions.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Contributing revenue</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Store className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Commission Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end gap-4">
            {monthlyData.map((data) => {
              const maxCommission = Math.max(...monthlyData.map((d) => d.commission))
              const height = (data.commission / maxCommission) * 200

              return (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="text-sm font-medium">{formatPrice(data.commission)}</div>
                  <div
                    className="w-full bg-primary/80 rounded-t-lg transition-all hover:bg-primary"
                    style={{ height: `${height}px` }}
                  />
                  <span className="text-xs text-muted-foreground">{data.month.slice(0, 3)}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Commission by Shop */}
      <Card>
        <CardHeader>
          <CardTitle>Commission by Shop</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shop</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Orders</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Commission (2%)</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shopCommissions.map(({ shop, orders, revenue, commission }) => (
                <TableRow key={shop.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={shop.logo || "/placeholder.svg"}
                        alt={shop.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <span className="font-medium">{shop.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{shop.city}</TableCell>
                  <TableCell>{orders}</TableCell>
                  <TableCell>{formatPrice(revenue)}</TableCell>
                  <TableCell className="text-green-600 font-medium">{formatPrice(commission)}</TableCell>
                  <TableCell>
                    <Badge variant="default">Active</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
