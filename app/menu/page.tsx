import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { MenuTabs } from "./MenuTabs";
import { restaurantInfo } from "@/lib/data/info";

export const metadata: Metadata = {
  title: "Menu | Restoran Kampung Seafood Parit Jawa",
  description:
    "Explore our full menu of live seafood, signature crabs, lala, fish, and pork-free kampung classics.",
};

export default function MenuPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl bg-terracotta/10 px-4 py-3 text-center text-sm font-medium text-terracotta">
          <span className="font-bold">CLOSED MONDAYS</span> &middot; Lunch {restaurantInfo.hours.lunch} &middot;
          Dinner {restaurantInfo.hours.dinner}
        </div>

        <div className="mt-8 text-center">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Our Menu</h1>
          <p className="mt-2 flex items-center justify-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" /> Fresh, live seafood &middot; 100% pork-free
          </p>
        </div>

        <MenuTabs />
      </div>
    </div>
  );
}
