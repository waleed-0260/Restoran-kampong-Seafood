import type { Metadata } from "next";
import { GalleryGrid } from "./GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery | Restoran Kampung Seafood Parit Jawa",
  description: "A look inside our live seafood tank, kampung dining hall, and private function rooms.",
};

export default function GalleryPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Gallery</h1>
          <p className="mt-2 text-muted-foreground">Food, ambience, and private events at Kampung Seafood.</p>
        </div>
        <div className="mt-8">
          <GalleryGrid />
        </div>
      </div>
    </div>
  );
}
