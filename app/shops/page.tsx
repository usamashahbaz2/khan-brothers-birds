"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MapPin, Truck, Search } from "lucide-react"
import { mockShops } from "@/lib/mock-data"

const cities = ["All", "Lahore", "Karachi", "Islamabad"]

export default function ShopsPage() {
  const [search, setSearch] = useState("")
  const [selectedCity, setSelectedCity] = useState("All")
  const [sortBy, setSortBy] = useState("rating")

  const filteredShops = useMemo(() => {
    let result = mockShops.filter((shop) => shop.isApproved && shop.isActive)

    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (shop) => shop.name.toLowerCase().includes(searchLower) || shop.description.toLowerCase().includes(searchLower),
      )
    }

    if (selectedCity !== "All") {
      result = result.filter((shop) => shop.city === selectedCity)
    }

    switch (sortBy) {
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "reviews":
        result.sort((a, b) => b.totalReviews - a.totalReviews)
        break
      case "sales":
        result.sort((a, b) => b.totalSales - a.totalSales)
        break
      case "newest":
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
    }

    return result
  }, [search, selectedCity, sortBy])

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Bird Shops</h1>
        <p className="text-muted-foreground">Discover trusted bird sellers across Pakistan</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search shops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={selectedCity} onValueChange={setSelectedCity}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            {cities.map((city) => (
              <SelectItem key={city} value={city}>
                {city === "All" ? "All Cities" : city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rating">Top Rated</SelectItem>
            <SelectItem value="reviews">Most Reviews</SelectItem>
            <SelectItem value="sales">Best Sellers</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <p className="text-sm text-muted-foreground mb-4">{filteredShops.length} shops found</p>

      {filteredShops.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No shops found matching your criteria</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredShops.map((shop) => (
            <Link href={`/shops/${shop.id}`} key={shop.id}>
              <Card className="group overflow-hidden hover:shadow-lg transition-shadow h-full">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={shop.coverImage || "/placeholder.svg"}
                    alt={shop.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={shop.logo || "/placeholder.svg"}
                        alt={shop.name}
                        className="h-14 w-14 rounded-full border-2 border-white object-cover"
                      />
                      <div className="text-white">
                        <h3 className="font-semibold text-lg">{shop.name}</h3>
                        <div className="flex items-center gap-1 text-sm opacity-90">
                          <MapPin className="h-3 w-3" />
                          {shop.city}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{shop.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{shop.rating}</span>
                      <span className="text-muted-foreground text-sm">({shop.totalReviews})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {shop.homeDeliveryEnabled && (
                        <Badge variant="secondary" className="text-xs">
                          <Truck className="h-3 w-3 mr-1" />
                          Delivery
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-xs">
                        {shop.totalSales} sales
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
