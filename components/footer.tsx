import Link from "next/link"
import { Bird, Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Bird className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Khan Brothers Birds</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Pakistan&apos;s premier marketplace for buying and selling quality birds. Connecting bird lovers since
              2024.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/shops" className="hover:text-primary transition-colors">
                  Browse Shops
                </Link>
              </li>
              <li>
                <Link href="/birds" className="hover:text-primary transition-colors">
                  All Birds
                </Link>
              </li>
              <li>
                <Link href="/register-shop" className="hover:text-primary transition-colors">
                  Register Your Shop
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +92 300 1234567
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                info@khanbrothersbirds.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Lahore, Pakistan
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2026 Khan Brothers Birds. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
