"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, Truck, Phone, Mail, Clock, Share2 } from "lucide-react"
import { mockShops, mockBirds, mockReviews } from "@/lib/mock-data"

export default function ShopDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const shop = mockShops.find((s) => s.id === id)
  if (!shop || !shop.isApproved) notFound()

  const shopBirds = mockBirds.filter((b) => b.shopId === shop.id && b.isAvailable)
  const shopReviews = mockReviews.filter((r) => r.shopId === shop.id)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div>
      {/* Shop Header */}
      <div className="relative h-64 md:h-80">
        <img src={shop.coverImage || "/placeholder.svg"} alt={shop.name} className="object-cover w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
      </div>

      <div className="container">
        <div className="relative -mt-20 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-end gap-6">
                <img
                  src={shop.logo || "/placeholder.svg"}
                  alt={shop.name}
                  className="h-32 w-32 rounded-xl border-4 border-background object-cover shadow-lg"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold">{shop.name}</h1>
                    <Badge className="bg-green-100 text-green-700">Verified</Badge>
                  </div>
                  <p className="text-muted-foreground mb-4 max-w-2xl">{shop.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{shop.rating}</span>
                      <span className="text-muted-foreground">({shop.totalReviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {shop.address}, {shop.city}
                    </div>
                    {shop.homeDeliveryEnabled && (
                      <Badge variant="secondary">
                        <Truck className="h-3 w-3 mr-1" />
                        Home Delivery
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button>
                    <Phone className="h-4 w-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shop Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{shop.totalSales}</div>
              <div className="text-sm text-muted-foreground">Total Sales</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{shopBirds.length}</div>
              <div className="text-sm text-muted-foreground">Birds Listed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{shop.rating}</div>
              <div className="text-sm text-muted-foreground">Rating</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{shop.totalReviews}</div>
              <div className="text-sm text-muted-foreground">Reviews</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="birds" className="mb-12">
          <TabsList>
            <TabsTrigger value="birds">Birds ({shopBirds.length})</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({shopReviews.length})</TabsTrigger>
            <TabsTrigger value="info">Shop Info</TabsTrigger>
          </TabsList>

          <TabsContent value="birds" className="mt-6">
            {shopBirds.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No birds currently available</p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {shopBirds.map((bird) => (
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
                        <h3 className="font-semibold line-clamp-1">{bird.name}</h3>
                        <p className="text-sm text-muted-foreground">{bird.species}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="font-bold text-primary">{formatPrice(bird.price)}</span>
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{bird.rating}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            {shopReviews.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No reviews yet</p>
            ) : (
              <div className="space-y-4">
                {shopReviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>{review.customerName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{review.customerName}</span>
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="mt-2 text-muted-foreground">{review.comment}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="mt-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Contact Information</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{shop.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{shop.email}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {shop.address}, {shop.city}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold">Shop Details</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>Member since {new Date(shop.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Truck className="h-4 w-4 text-muted-foreground" />
                        <span>{shop.homeDeliveryEnabled ? "Home delivery available" : "Pickup only"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
