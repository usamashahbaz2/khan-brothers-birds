"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, MoreHorizontal, Check, X, Eye, Ban, Star, MapPin, Phone, Mail } from "lucide-react"
import { mockShops, mockUsers, mockOrders } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

export default function AdminShopsPage() {
  const { toast } = useToast()
  const [search, setSearch] = useState("")
  const [selectedShop, setSelectedShop] = useState<(typeof mockShops)[0] | null>(null)
  const [dialogAction, setDialogAction] = useState<"view" | "approve" | "reject" | null>(null)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const pendingShops = mockShops.filter(
    (s) => !s.isApproved && (s.name.toLowerCase().includes(search.toLowerCase()) || search === ""),
  )

  const approvedShops = mockShops.filter(
    (s) => s.isApproved && (s.name.toLowerCase().includes(search.toLowerCase()) || search === ""),
  )

  const handleApprove = () => {
    toast({
      title: "Shop Approved",
      description: `${selectedShop?.name} has been approved and can now list products.`,
    })
    setSelectedShop(null)
    setDialogAction(null)
  }

  const handleReject = () => {
    toast({
      title: "Shop Rejected",
      description: `${selectedShop?.name} registration has been rejected.`,
      variant: "destructive",
    })
    setSelectedShop(null)
    setDialogAction(null)
  }

  const ShopCard = ({ shop, showActions = true }: { shop: (typeof mockShops)[0]; showActions?: boolean }) => {
    const owner = mockUsers.find((u) => u.id === shop.ownerId)
    const shopOrders = mockOrders.filter((o) => o.shopId === shop.id)
    const shopRevenue = shopOrders.reduce((sum, o) => sum + o.total, 0)

    return (
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <img src={shop.logo || "/placeholder.svg"} alt={shop.name} className="h-20 w-20 rounded-lg object-cover" />
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{shop.name}</h3>
                  <p className="text-sm text-muted-foreground">{owner?.name}</p>
                </div>
                {showActions && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setSelectedShop(shop)
                          setDialogAction("view")
                        }}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      {!shop.isApproved && (
                        <>
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedShop(shop)
                              setDialogAction("approve")
                            }}
                          >
                            <Check className="h-4 w-4 mr-2" />
                            Approve
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => {
                              setSelectedShop(shop)
                              setDialogAction("reject")
                            }}
                          >
                            <X className="h-4 w-4 mr-2" />
                            Reject
                          </DropdownMenuItem>
                        </>
                      )}
                      {shop.isApproved && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Ban className="h-4 w-4 mr-2" />
                            Suspend Shop
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
              <div className="flex items-center gap-4 mt-2 text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {shop.city}
                </div>
                {shop.isApproved && (
                  <>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      {shop.rating}
                    </div>
                    <span className="text-muted-foreground">{shop.totalSales} sales</span>
                  </>
                )}
              </div>
              {shop.isApproved && (
                <div className="mt-2 text-sm">
                  <span className="text-muted-foreground">Revenue: </span>
                  <span className="font-medium">{formatPrice(shopRevenue)}</span>
                </div>
              )}
            </div>
          </div>
          {!shop.isApproved && (
            <div className="flex gap-2 mt-4 pt-4 border-t">
              <Button
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => {
                  setSelectedShop(shop)
                  setDialogAction("reject")
                }}
              >
                <X className="h-4 w-4 mr-2" />
                Reject
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setSelectedShop(shop)
                  setDialogAction("approve")
                }}
              >
                <Check className="h-4 w-4 mr-2" />
                Approve
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Manage Shops</h1>
        <p className="text-muted-foreground">Review and manage shop registrations</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search shops..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending" className="gap-2">
            Pending Approval
            {pendingShops.length > 0 && (
              <Badge variant="destructive" className="h-5 w-5 p-0 text-xs">
                {pendingShops.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="approved">Approved ({approvedShops.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6">
          {pendingShops.length === 0 ? (
            <div className="text-center py-12">
              <Check className="h-12 w-12 mx-auto text-green-500 mb-4" />
              <p className="text-muted-foreground">No pending approvals</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {pendingShops.map((shop) => (
                <ShopCard key={shop.id} shop={shop} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="approved" className="mt-6">
          {approvedShops.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No approved shops found</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {approvedShops.map((shop) => (
                <ShopCard key={shop.id} shop={shop} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Shop Details Dialog */}
      <Dialog open={dialogAction === "view"} onOpenChange={() => setDialogAction(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedShop?.name}</DialogTitle>
            <DialogDescription>Shop Details</DialogDescription>
          </DialogHeader>
          {selectedShop && (
            <div className="space-y-4">
              <div className="flex gap-4">
                <img
                  src={selectedShop.coverImage || "/placeholder.svg"}
                  alt={selectedShop.name}
                  className="w-full h-32 rounded-lg object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground">{selectedShop.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  {selectedShop.address}, {selectedShop.city}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  {selectedShop.phone}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  {selectedShop.email}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Approve Confirmation Dialog */}
      <Dialog open={dialogAction === "approve"} onOpenChange={() => setDialogAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Shop</DialogTitle>
            <DialogDescription>
              Are you sure you want to approve {selectedShop?.name}? They will be able to list products on the
              marketplace.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogAction(null)} className="bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleApprove}>Approve Shop</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Confirmation Dialog */}
      <Dialog open={dialogAction === "reject"} onOpenChange={() => setDialogAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Shop</DialogTitle>
            <DialogDescription>
              Are you sure you want to reject {selectedShop?.name}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogAction(null)} className="bg-transparent">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleReject}>
              Reject Shop
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
