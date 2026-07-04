import type { Metadata } from "next";
import Link from "next/link";
import { Fish, Utensils, PartyPopper, Star, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { DishCard } from "@/components/menu/DishCard";
import { StatCounter } from "@/components/home/StatCounter";
import { HeroReveal, FadeInSection, DragCarousel } from "@/components/home/HomeMotion";
import { signatureDishes, mustTryDishes } from "@/lib/data/menu";
import { restaurantInfo, whatsappReservationLink } from "@/lib/data/info";

export const metadata: Metadata = {
  title: "Restoran Kampung Seafood • Parit Jawa | Live Seafood in Damansara Jaya",
  description:
    "Freshest live seafood and authentic Malaysian kampung flavours. Pork-free. Damansara Jaya, Petaling Jaya. Closed Mondays.",
};

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-grain relative overflow-hidden bg-cream px-4 pt-14 pb-16 sm:px-6 lg:px-8">
        <HeroReveal>
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-3 font-medium text-forest">
              Pork-Free · Damansara Jaya · Since New Peng Wah
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Freshest Live Seafood.
              <br />
              Authentic Malaysian Flavours.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              {restaurantInfo.tagline}. {restaurantInfo.subTagline}.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/menu">
                <Button size="lg" className="bg-terracotta text-cream hover:bg-terracotta-dark">
                  Explore Menu
                </Button>
              </Link>
              <a href={whatsappReservationLink} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-forest text-forest hover:bg-forest/10">
                  Reserve a Table
                </Button>
              </a>
            </div>
          </div>
        </HeroReveal>
        <div className="mx-auto mt-10 max-w-6xl">
          <PlaceholderImage aspectRatio="wide" className="h-[45vh] sm:h-[60vh]" label="Kampung Seafood Hero" />
        </div>
      </section>

      {/* Stats */}
      <FadeInSection className="border-y border-border bg-card px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 sm:grid-cols-4">
          <StatCounter value={4.8} label="Google Rating" suffix="★" />
          <StatCounter value={1000} label="Google Reviews" suffix="+" />
          <StatCounter value={100} label="Pork-Free" suffix="%" />
          <StatCounter value={7} label="Days Live Seafood" />
        </div>
      </FadeInSection>

      {/* Signature Carousel */}
      <FadeInSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">Signature Dishes</h2>
          <p className="mt-1 text-muted-foreground">Drag to explore our house favourites.</p>
          <DragCarousel>
            {signatureDishes.map((item) => (
              <div key={item.id} className="w-64 shrink-0 sm:w-72">
                <DishCard item={item} />
              </div>
            ))}
          </DragCarousel>
        </div>
      </FadeInSection>

      {/* Our Story */}
      <FadeInSection className="bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">Our Story</h2>
            <p className="mt-4 text-muted-foreground">
              Restoran Kampung Seafood Parit Jawa was reborn from the long-established New Peng Wah,
              reimagined with a complete pork-free menu that welcomes every diner. The name &ldquo;Parit
              Jawa&rdquo; is a nod to the coastal Johor kampung style of cooking &mdash; asam pedas, lala
              soups, nyonya sauces &mdash; authentic Malaysian heritage flavours served with real kampung
              warmth.
            </p>
            <p className="mt-4 text-muted-foreground">
              Right across from Atria Shopping Centre in Damansara Jaya, we&apos;re proud to be the family
              gathering spot for PJ regulars &mdash; long, leisurely lunches and dinners, tables packed
              with shared dishes, and a live seafood tank to guarantee freshness.
            </p>
          </div>
          <PlaceholderImage aspectRatio="video" label="Our Story" />
        </div>
      </FadeInSection>

      {/* Why Us */}
      <FadeInSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-3">
          {[
            { icon: Fish, title: "Live Seafood Tank", desc: "Fresh from tank to table, every single day." },
            { icon: Utensils, title: "Authentic Kampung Recipes", desc: "Coastal Johor flavours passed down through generations." },
            { icon: PartyPopper, title: "Private Dining & Karaoke", desc: "Function rooms perfect for family gatherings and events." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
              <Icon className="mx-auto h-8 w-8 text-terracotta" />
              <h3 className="mt-3 font-heading text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </FadeInSection>

      {/* Must Try 2x2 */}
      <FadeInSection className="bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">Must-Try Dishes</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {mustTryDishes.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* Social proof */}
      <FadeInSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2 rounded-full bg-gold/20 px-4 py-2 text-sm font-semibold text-foreground">
            <Star className="h-4 w-4 fill-gold text-gold" /> 4.8★ on Google &middot; {restaurantInfo.reviewCount}+ reviews
          </div>
          <p className="text-muted-foreground">Closed Mondays &mdash; book ahead for weekends!</p>
          <a
            href={restaurantInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-medium text-forest hover:underline"
          >
            <Camera className="h-4 w-4" /> {restaurantInfo.instagramHandle}
          </a>
        </div>
      </FadeInSection>

      {/* Private dining teaser */}
      <FadeInSection className="bg-forest px-4 py-16 text-cream sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">Private Dining & Karaoke</h2>
          <p className="max-w-xl text-cream/80">
            Celebrating a birthday, family reunion, or corporate event? Our function rooms with karaoke
            comfortably host 10&ndash;50 pax.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-gold text-foreground hover:bg-gold-dark">
              Enquire Now
            </Button>
          </Link>
        </div>
      </FadeInSection>
    </div>
  );
}
