"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Star, Search, Filter, X } from "lucide-react"
import { mockBirds, mockShops } from "@/lib/mock-data"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const species = ["All", "Parakeet", "Lovebird", "Budgie", "Cockatiel", "Canary", "Parrot", "Finch"]
const cities = ["All", "Lahore", "Karachi", "Islamabad"]

export default function BirdsPage() {
  const [search, setSearch] = useState("")
  const [selectedSpecies, setSelectedSpecies] = useState("All")
  const [selectedCity, setSelectedCity] = useState("All")
  const [priceRange, setPriceRange] = useState([0, 200000])
  const [sortBy, setSortBy] = useState("featured")

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const filteredBirds = useMemo(() => {
    let result = mockBirds.filter((bird) => bird.isAvailable)

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (bird) => bird.name.toLowerCase().includes(searchLower) || bird.species.toLowerCase().includes(searchLower),
      )
    }

    // Species filter
    if (selectedSpecies !== "All") {
      result = result.filter((bird) => bird.species === selectedSpecies)
    }

    // City filter
    if (selectedCity !== "All") {
      result = result.filter((bird) => {
        const shop = mockShops.find((s) => s.id === bird.shopId)
        return shop?.city === selectedCity
      })
    }

    // Price filter
    result = result.filter((bird) => bird.price >= priceRange[0] && bird.price <= priceRange[1])

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
    }

    return result
  }, [search, selectedSpecies, selectedCity, priceRange, sortBy])

  const clearFilters = () => {
    setSearch("")
    setSelectedSpecies("All")
    setSelectedCity("All")
    setPriceRange([0, 200000])
    setSortBy("featured")
  }

  const hasActiveFilters =
    search || selectedSpecies !== "All" || selectedCity !== "All" || priceRange[0] > 0 || priceRange[1] < 200000

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <Label className="text-sm font-medium mb-2 block">Species</Label>
        <Select value={selectedSpecies} onValueChange={setSelectedSpecies}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {species.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-sm font-medium mb-2 block">City</Label>
        <Select value={selectedCity} onValueChange={setSelectedCity}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {cities.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-sm font-medium mb-4 block">
          Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
        </Label>
        <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={200000} step={1000} className="mt-2" />
      </div>

      {hasActiveFilters && (
        <Button variant="outline" className="w-full bg-transparent" onClick={clearFilters}>
          <X className="h-4 w-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Browse Birds</h1>
        <p className="text-muted-foreground">Find your perfect feathered companion from trusted sellers</p>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search birds by name or species..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>

          {/* Mobile Filter Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="md:hidden bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Filters
                {hasActiveFilters && <Badge className="ml-2 h-5 w-5 p-0 text-xs">!</Badge>}
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block w-64 shrink-0">
          <div className="sticky top-24 border rounded-lg p-4">
            <h2 className="font-semibold mb-4">Filters</h2>
            <FilterContent />
          </div>
        </aside>

        {/* Birds Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">{filteredBirds.length} birds found</p>
          </div>

          {filteredBirds.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No birds match your filters</p>
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBirds.map((bird) => {
                const shop = mockShops.find((s) => s.id === bird.shopId)
                return (
                  <Link href={`/birds/${bird.id}`} key={bird.id}>
                    <Card className="group overflow-hidden hover:shadow-lg transition-shadow h-full">
                      <div className="aspect-square relative overflow-hidden">
                        <img
                          src={bird.images[0] || "/placeholder.svg"}
                          alt={bird.name}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        />
                        {bird.quantity <= 2 && (
                          <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
                            Only {bird.quantity} left
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <p className="text-xs text-muted-foreground mb-1">
                          {shop?.name} - {shop?.city}
                        </p>
                        <h3 className="font-semibold line-clamp-1">{bird.name}</h3>
                        <p className="text-sm text-muted-foreground">{bird.species}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="font-bold text-primary">{formatPrice(bird.price)}</span>
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{bird.rating}</span>
                            <span className="text-muted-foreground">({bird.totalReviews})</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
