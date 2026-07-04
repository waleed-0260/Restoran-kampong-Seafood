import Link from "next/link";
import { MapPin, Phone, Mail, Camera, ThumbsUp, ShieldCheck } from "lucide-react";
import { restaurantInfo } from "@/lib/data/info";

export function Footer() {
  return (
    <footer className="border-t border-border bg-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-heading text-lg font-semibold text-terracotta">
            Kampung Seafood
          </h3>
          <p className="text-sm text-muted-foreground">Parit Jawa</p>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-forest">
            <ShieldCheck className="h-4 w-4" /> Pork-Free · No Lard
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h4 className="font-heading font-semibold">Find Us</h4>
          <p className="flex gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" /> {restaurantInfo.address}
          </p>
          {restaurantInfo.phones.map((phone) => (
            <p key={phone} className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4 shrink-0" /> {phone}
            </p>
          ))}
          <p className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4 shrink-0" /> {restaurantInfo.email}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h4 className="font-heading font-semibold">Hours</h4>
          <p className="text-muted-foreground">Lunch: {restaurantInfo.hours.lunch}</p>
          <p className="text-muted-foreground">Dinner: {restaurantInfo.hours.dinner}</p>
          <p className="font-semibold text-terracotta">
            Closed {restaurantInfo.hours.closed}
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-heading font-semibold">Quick Links</h4>
          <div className="flex flex-col gap-1 text-muted-foreground">
            <Link href="/menu" className="hover:text-terracotta">Menu</Link>
            <Link href="/reservation" className="hover:text-terracotta">Reservation</Link>
            <Link href="/gallery" className="hover:text-terracotta">Gallery</Link>
            <Link href="/contact" className="hover:text-terracotta">Contact</Link>
          </div>
          <div className="flex gap-3 pt-1">
            <a href={restaurantInfo.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Camera className="h-5 w-5 text-muted-foreground hover:text-terracotta" />
            </a>
            <a href={restaurantInfo.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <ThumbsUp className="h-5 w-5 text-muted-foreground hover:text-terracotta" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Restoran Kampung Seafood Parit Jawa. All rights reserved.
      </div>
    </footer>
  );
}
