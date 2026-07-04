import type { Metadata } from "next";
import { MapPin, Phone, Mail, Camera, ThumbsUp, Train, Truck, Fish } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeInSection } from "@/components/home/HomeMotion";
import { restaurantInfo } from "@/lib/data/info";

export const metadata: Metadata = {
  title: "Contact | Restoran Kampung Seafood Parit Jawa",
  description: "Address, phone, hours, and directions to Restoran Kampung Seafood Parit Jawa in Damansara Jaya.",
};

export default function ContactPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Contact Us</h1>
          <p className="mt-2 text-muted-foreground">We&apos;re right across from Atria Shopping Centre.</p>
        </div>

        <FadeInSection className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="flex gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-terracotta" />
              <p className="text-sm text-muted-foreground">{restaurantInfo.address}</p>
            </div>
            {restaurantInfo.phones.map((phone) => (
              <div key={phone} className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-terracotta" />
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-sm text-muted-foreground hover:text-terracotta">
                  {phone}
                </a>
              </div>
            ))}
            <div className="flex gap-3">
              <Mail className="h-5 w-5 shrink-0 text-terracotta" />
              <a href={`mailto:${restaurantInfo.email}`} className="text-sm text-muted-foreground hover:text-terracotta">
                {restaurantInfo.email}
              </a>
            </div>

            <a
              href={restaurantInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-medium text-terracotta hover:underline"
            >
              Get Directions →
            </a>

            <div className="mt-4 flex gap-4">
              <a href={restaurantInfo.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-terracotta">
                <Camera className="h-4 w-4" /> {restaurantInfo.instagramHandle}
              </a>
              <a href={restaurantInfo.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-terracotta">
                <ThumbsUp className="h-4 w-4" /> Facebook
              </a>
            </div>
          </div>

          <PlaceholderImage aspectRatio="video" label="Map — Damansara Jaya" />
        </FadeInSection>

        <FadeInSection className="mt-16">
          <h2 className="font-heading text-2xl font-bold">Hours</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-4 font-medium">Lunch</td>
                  <td className="p-4 text-muted-foreground">{restaurantInfo.hours.lunch}</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 font-medium">Dinner</td>
                  <td className="p-4 text-muted-foreground">{restaurantInfo.hours.dinner}</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-terracotta">Closed</td>
                  <td className="p-4 font-medium text-terracotta">{restaurantInfo.hours.closed}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </FadeInSection>

        <FadeInSection className="mt-16 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <Train className="h-6 w-6 text-forest" />
            <h3 className="mt-3 font-heading font-semibold">How to Find Us</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Near Atria Shopping Centre, Damansara Jaya. Accessible via MRT Phileo Damansara and the free Atria shuttle.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Truck className="h-6 w-6 text-forest" />
            <h3 className="mt-3 font-heading font-semibold">Delivery & Takeout</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Contactless delivery and takeout available — call ahead or order via WhatsApp.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Fish className="h-6 w-6 text-forest" />
            <h3 className="mt-3 font-heading font-semibold">Live Seafood Retail</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Take home fresh live seafood straight from our tank.
            </p>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
}
