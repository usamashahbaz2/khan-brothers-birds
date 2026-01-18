"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Bird, Plus, Search, MoreHorizontal, Pencil, Trash2, Eye, EyeOff, Star } from "lucide-react"
import { mockBirds, mockShops } from "@/lib/mock-data"
import { useAppStore } from "@/lib/store"

export default function ShopBirdsPage() {
  const { currentUser } = useAppStore()
  const [search, setSearch] = useState("")
  const [view, setView] = useState<"grid" | "table">("grid")

  const shop = mockShops.find((s) => s.ownerId === currentUser?.id)
  const shopBirds = mockBirds.filter((b) => b.shopId === shop?.id)

  const filteredBirds = shopBirds.filter(
    (bird) =>
      bird.name.toLowerCase().includes(search.toLowerCase()) ||
      bird.species.toLowerCase().includes(search.toLowerCase()),
  )

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Birds</h1>
          <p className="text-muted-foreground">Manage your bird listings</p>
        </div>
        <Link href="/shop-dashboard/birds/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add New Bird
          </Button>
        </Link>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search birds..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center border rounded-lg">
          <Button
            variant={view === "grid" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("grid")}
            className="rounded-r-none"
          >
            Grid
          </Button>
          <Button
            variant={view === "table" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("table")}
            className="rounded-l-none"
          >
            Table
          </Button>
        </div>
      </div>

      {filteredBirds.length === 0 ? (
        <div className="text-center py-16">
          <Bird className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Birds Listed</h2>
          <p className="text-muted-foreground mb-6">Start adding birds to your shop</p>
          <Link href="/shop-dashboard/birds/new">
            <Button>Add Your First Bird</Button>
          </Link>
        </div>
      ) : view === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredBirds.map((bird) => (
            <Card key={bird.id} className="overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src={bird.images[0] || "/placeholder.svg"}
                  alt={bird.name}
                  className="object-cover w-full h-full"
                />
                {!bird.isAvailable && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge variant="secondary">Unavailable</Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold line-clamp-1">{bird.name}</h3>
                    <p className="text-sm text-muted-foreground">{bird.species}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Pencil className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        {bird.isAvailable ? (
                          <>
                            <EyeOff className="h-4 w-4 mr-2" />
                            Mark Unavailable
                          </>
                        ) : (
                          <>
                            <Eye className="h-4 w-4 mr-2" />
                            Mark Available
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-bold text-primary">{formatPrice(bird.price)}</span>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    {bird.rating}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2 text-sm text-muted-foreground">
                  <span>Stock: {bird.quantity}</span>
                  <span>{bird.totalReviews} reviews</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bird</TableHead>
                <TableHead>Species</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBirds.map((bird) => (
                <TableRow key={bird.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={bird.images[0] || "/placeholder.svg"}
                        alt={bird.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <span className="font-medium">{bird.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{bird.species}</TableCell>
                  <TableCell>{formatPrice(bird.price)}</TableCell>
                  <TableCell>{bird.quantity}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {bird.rating}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={bird.isAvailable ? "default" : "secondary"}>
                      {bird.isAvailable ? "Available" : "Unavailable"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Pencil className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  )
}
