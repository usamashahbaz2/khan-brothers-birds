"use client"

import { use, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Star,
  MapPin,
  Truck,
  ShoppingCart,
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  Check,
} from "lucide-react"
import { mockBirds, mockShops, mockReviews } from "@/lib/mock-data"
import { useAppStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"

export default function BirdDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [currentImage, setCurrentImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart, currentUser } = useAppStore()
  const { toast } = useToast()

  const bird = mockBirds.find((b) => b.id === id)
  if (!bird) notFound()

  const shop = mockShops.find((s) => s.id === bird.shopId)
  const reviews = mockReviews.filter((r) => r.birdId === bird.id)
  const relatedBirds = mockBirds.filter((b) => b.species === bird.species && b.id !== bird.id).slice(0, 4)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handleAddToCart = () => {
    if (!currentUser) {
      toast({
        title: "Please sign in",
        description: "You need to sign in to add items to cart",
        variant: "destructive",
      })
      return
    }
    if (shop) {
      for (let i = 0; i < quantity; i++) {
        addToCart(bird, shop)
      }
      toast({
        title: "Added to cart",
        description: `${quantity} x ${bird.name} added to your cart`,
      })
    }
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % bird.images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + bird.images.length) % bird.images.length)
  }

  return (
    <div className="container py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span>/</span>
        <Link href="/birds" className="hover:text-primary">
          Birds
        </Link>
        <span>/</span>
        <span className="text-foreground">{bird.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
            <img
              src={bird.images[currentImage] || "/placeholder.svg"}
              alt={bird.name}
              className="object-cover w-full h-full"
            />
            {bird.images.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}
            {bird.quantity <= 2 && (
              <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
                Only {bird.quantity} left
              </Badge>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {bird.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  currentImage === idx ? "border-primary" : "border-transparent"
                }`}
              >
                <img src={img || "/placeholder.svg"} alt="" className="object-cover w-full h-full" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Link href={`/shops/${shop?.id}`} className="text-sm text-primary hover:underline">
              {shop?.name}
            </Link>
            <h1 className="text-3xl font-bold mt-1">{bird.name}</h1>
            <div className="flex items-center gap-4 mt-2">
              <Badge variant="secondary">{bird.species}</Badge>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{bird.rating}</span>
                <span className="text-muted-foreground">({bird.totalReviews} reviews)</span>
              </div>
            </div>
          </div>

          <div className="text-4xl font-bold text-primary">{formatPrice(bird.price)}</div>

          <p className="text-muted-foreground leading-relaxed">{bird.description}</p>

          {/* Shop Info Card */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <img
                  src={shop?.logo || "/placeholder.svg"}
                  alt={shop?.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <Link href={`/shops/${shop?.id}`} className="font-semibold hover:text-primary">
                    {shop?.name}
                  </Link>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {shop?.address}, {shop?.city}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t text-sm">
                {shop?.homeDeliveryEnabled && (
                  <div className="flex items-center gap-1 text-primary">
                    <Truck className="h-4 w-4" />
                    Home Delivery Available
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Check className="h-4 w-4 text-green-500" />
                  Verified Shop
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-lg">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.min(bird.quantity, quantity + 1))}
                disabled={quantity >= bird.quantity}
              >
                +
              </Button>
            </div>
            <span className="text-sm text-muted-foreground">{bird.quantity} available</span>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1 gap-2" size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </Button>
            <Button variant="outline" size="lg">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="reviews" className="mb-12">
        <TabsList>
          <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
          <TabsTrigger value="shop">About Shop</TabsTrigger>
        </TabsList>
        <TabsContent value="reviews" className="mt-6">
          {reviews.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No reviews yet for this bird.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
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
        <TabsContent value="shop" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-6">
                <img
                  src={shop?.coverImage || "/placeholder.svg"}
                  alt={shop?.name}
                  className="w-32 h-32 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold">{shop?.name}</h3>
                  <p className="text-muted-foreground mt-2">{shop?.description}</p>
                  <div className="flex items-center gap-4 mt-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{shop?.rating}</span>
                      <span className="text-muted-foreground">({shop?.totalReviews} reviews)</span>
                    </div>
                    <span className="text-muted-foreground">{shop?.totalSales} sales</span>
                  </div>
                  <Link href={`/shops/${shop?.id}`}>
                    <Button className="mt-4">Visit Shop</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Related Birds */}
      {relatedBirds.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">Related Birds</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBirds.map((relatedBird) => {
              const relatedShop = mockShops.find((s) => s.id === relatedBird.shopId)
              return (
                <Link href={`/birds/${relatedBird.id}`} key={relatedBird.id}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square relative overflow-hidden">
                      <img
                        src={relatedBird.images[0] || "/placeholder.svg"}
                        alt={relatedBird.name}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <p className="text-xs text-muted-foreground mb-1">{relatedShop?.name}</p>
                      <h3 className="font-semibold line-clamp-1">{relatedBird.name}</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-primary">{formatPrice(relatedBird.price)}</span>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{relatedBird.rating}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
