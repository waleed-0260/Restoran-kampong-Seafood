import type { Metadata } from "next";
import Link from "next/link";
import { Fish, ShieldCheck, Utensils, Users } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeInSection } from "@/components/home/HomeMotion";

export const metadata: Metadata = {
  title: "About Us | Restoran Kampung Seafood Parit Jawa",
  description:
    "From New Peng Wah to Kampung Seafood Parit Jawa — our pork-free, coastal Johor kampung heritage story.",
};

const values = [
  { icon: Fish, title: "Fresh Live Seafood", desc: "Sourced fresh daily from our on-site live tank." },
  { icon: ShieldCheck, title: "Pork-Free, Halal-Friendly", desc: "No pork, no lard — welcoming for every diner." },
  { icon: Utensils, title: "Authentic Kampung Flavors", desc: "Coastal Johor recipes, from asam pedas to lala soup." },
  { icon: Users, title: "Family & Community", desc: "A warm gathering place for PJ families and regulars." },
];

export default function AboutPage() {
  return (
    <div>
      <FadeInSection className="bg-grain bg-cream px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-medium text-forest">Our Story</p>
            <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
              From New Peng Wah to Kampung Seafood
            </h1>
            <p className="mt-4 text-muted-foreground">
              Originally a long-established Chinese restaurant called New Peng Wah, we were reborn as
              Restoran Kampung Seafood Parit Jawa &mdash; a complete reinvention focused on live, fresh
              seafood with a pork-free menu that suits Muslim and non-Muslim diners alike.
            </p>
            <p className="mt-4 text-muted-foreground">
              The name &ldquo;Parit Jawa&rdquo; nods to the coastal Johor kampung style of cooking &mdash;
              asam pedas, lala soups, nyonya sauces &mdash; authentic Malaysian heritage flavours served
              with real kampung warmth, right across from Atria Shopping Centre in Damansara Jaya.
            </p>
          </div>
          <PlaceholderImage aspectRatio="video" label="New Peng Wah → Kampung Seafood" />
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">Our Kitchen Philosophy</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Live seafood sourced fresh daily, authentic local sauces made in-house, and a promise of
            no pork and no lard in every dish. We cook for long, leisurely family gatherings &mdash;
            generous portions, honest prices, and dishes made to be shared.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">Our Friendly Team</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From Ms. Ah Yi to Mr. Bella and the whole family behind the counter, our team greets every
            guest like they&apos;re coming home &mdash; the personal touch our regulars keep coming back for.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
              <Icon className="mx-auto h-8 w-8 text-terracotta" />
              <h3 className="mt-3 font-heading text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <PlaceholderImage aspectRatio="video" label="Private Dining & Karaoke Room" />
          <div>
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">Private Dining & Karaoke</h2>
            <p className="mt-4 text-muted-foreground">
              Our function rooms are built for celebration &mdash; birthdays, reunions, and corporate
              gatherings, complete with karaoke and comfortable seating for 10 to 50 pax.
            </p>
            <Link href="/reservation" className="mt-4 inline-block font-medium text-terracotta hover:underline">
              Book a function room →
            </Link>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">Gallery</h2>
            <Link href="/gallery" className="font-medium text-terracotta hover:underline">
              View all →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <PlaceholderImage key={i} aspectRatio="square" label={`Gallery ${i + 1}`} />
            ))}
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
