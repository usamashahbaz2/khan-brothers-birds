"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MessageSquare } from "lucide-react"
import { mockReviews, mockBirds, mockShops } from "@/lib/mock-data"
import { useAppStore } from "@/lib/store"

export default function ShopReviewsPage() {
  const { currentUser } = useAppStore()

  const shop = mockShops.find((s) => s.ownerId === currentUser?.id)
  const shopReviews = mockReviews.filter((r) => r.shopId === shop?.id)

  // Calculate average rating
  const avgRating =
    shopReviews.length > 0 ? (shopReviews.reduce((sum, r) => sum + r.rating, 0) / shopReviews.length).toFixed(1) : "0.0"

  // Rating distribution
  const ratingDist = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: shopReviews.filter((r) => r.rating === rating).length,
    percentage:
      shopReviews.length > 0 ? (shopReviews.filter((r) => r.rating === rating).length / shopReviews.length) * 100 : 0,
  }))

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reviews</h1>
        <p className="text-muted-foreground">See what customers are saying about your birds</p>
      </div>

      {/* Rating Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-5xl font-bold">{avgRating}</div>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < Math.round(Number(avgRating)) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{shopReviews.length} reviews</p>
              </div>
              <div className="flex-1 space-y-2">
                {ratingDist.map(({ rating, count, percentage }) => (
                  <div key={rating} className="flex items-center gap-2 text-sm">
                    <span className="w-3">{rating}</span>
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${percentage}%` }} />
                    </div>
                    <span className="w-8 text-muted-foreground">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Review Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">
                  {shopReviews.filter((r) => r.rating >= 4).length}
                </div>
                <div className="text-sm text-muted-foreground">Positive Reviews</div>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {shopReviews.filter((r) => r.rating < 4).length}
                </div>
                <div className="text-sm text-muted-foreground">Needs Attention</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reviews List */}
      {shopReviews.length === 0 ? (
        <div className="text-center py-16">
          <MessageSquare className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Reviews Yet</h2>
          <p className="text-muted-foreground">Customer reviews will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {shopReviews.map((review) => {
            const bird = mockBirds.find((b) => b.id === review.birdId)

            return (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback>{review.customerName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-medium">{review.customerName}</span>
                          <span className="text-muted-foreground text-sm mx-2">reviewed</span>
                          <span className="font-medium text-primary">{bird?.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                          />
                        ))}
                      </div>
                      <p className="mt-3 text-muted-foreground">{review.comment}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
