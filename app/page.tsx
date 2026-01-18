import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Truck, Shield, ArrowRight } from "lucide-react"
import { mockShops, mockBirds } from "@/lib/mock-data"

export default function HomePage() {
  const featuredShops = mockShops.filter((shop) => shop.isApproved).slice(0, 3)
  const featuredBirds = mockBirds.slice(0, 4)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="text-sm">
                Pakistan&apos;s #1 Bird Marketplace
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                Find Your Perfect Feathered Companion
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                Connect with trusted bird sellers across Pakistan. From parakeets to parrots, discover healthy birds
                from verified shops.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/birds">
                  <Button size="lg" className="gap-2">
                    Browse Birds <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/signup?type=shop_owner">
                  <Button size="lg" variant="outline">
                    Register Your Shop
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/colorful-parrots-and-exotic-birds-in-beautiful-nat.jpg"
                  alt="Colorful birds"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Verified Sellers</p>
                    <p className="text-sm text-muted-foreground">100% Trusted</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-b">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Verified Shops</h3>
                <p className="text-sm text-muted-foreground">
                  All shops are verified by our team to ensure quality and trust.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Safe Delivery</h3>
                <p className="text-sm text-muted-foreground">
                  Choose home delivery or pickup from shop. Birds are shipped safely.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Honest Reviews</h3>
                <p className="text-sm text-muted-foreground">
                  Real reviews from real buyers help you make informed decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Birds */}
      <section className="py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Featured Birds</h2>
              <p className="text-muted-foreground mt-1">Discover our handpicked selection</p>
            </div>
            <Link href="/birds">
              <Button variant="ghost" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBirds.map((bird) => {
              const shop = mockShops.find((s) => s.id === bird.shopId)
              return (
                <Link href={`/birds/${bird.id}`} key={bird.id}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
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
                      <p className="text-xs text-muted-foreground mb-1">{shop?.name}</p>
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
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Shops */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Top Shops</h2>
              <p className="text-muted-foreground mt-1">Trusted sellers across Pakistan</p>
            </div>
            <Link href="/shops">
              <Button variant="ghost" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredShops.map((shop) => (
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
                          className="h-12 w-12 rounded-full border-2 border-white object-cover"
                        />
                        <div className="text-white">
                          <h3 className="font-semibold">{shop.name}</h3>
                          <div className="flex items-center gap-1 text-sm opacity-90">
                            <MapPin className="h-3 w-3" />
                            {shop.city}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{shop.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{shop.rating}</span>
                        <span className="text-muted-foreground">({shop.totalReviews})</span>
                      </div>
                      {shop.homeDeliveryEnabled && (
                        <Badge variant="secondary" className="text-xs">
                          <Truck className="h-3 w-3 mr-1" />
                          Delivery
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-center text-primary-foreground">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Selling?</h2>
            <p className="text-primary-foreground/80 max-w-md mx-auto mb-6">
              Join hundreds of successful bird sellers on Khan Brothers Birds. Low 2% commission on sales.
            </p>
            <Link href="/signup?type=shop_owner">
              <Button size="lg" variant="secondary">
                Register Your Shop Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
