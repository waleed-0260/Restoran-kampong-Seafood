"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Category = "All" | "Food" | "Ambience" | "Private Events";
const categories: Category[] = ["All", "Food", "Ambience", "Private Events"];

interface GalleryItem {
  id: number;
  label: string;
  category: Exclude<Category, "All">;
  aspect: "square" | "portrait" | "video";
}

const items: GalleryItem[] = [
  { id: 1, label: "Sweet & Sour Chilli Crab", category: "Food", aspect: "square" },
  { id: 2, label: "Live Seafood Tank", category: "Ambience", aspect: "portrait" },
  { id: 3, label: "Signature Lala Soup", category: "Food", aspect: "video" },
  { id: 4, label: "Function Room Karaoke", category: "Private Events", aspect: "square" },
  { id: 5, label: "Dining Hall", category: "Ambience", aspect: "portrait" },
  { id: 6, label: "Deep Fried Senangin", category: "Food", aspect: "square" },
  { id: 7, label: "Family Gathering", category: "Private Events", aspect: "video" },
  { id: 8, label: "Asam Pedas Fish", category: "Food", aspect: "portrait" },
  { id: 9, label: "Restaurant Entrance", category: "Ambience", aspect: "square" },
  { id: 10, label: "Birthday Celebration", category: "Private Events", aspect: "square" },
  { id: 11, label: "Garlic Butter Prawn", category: "Food", aspect: "video" },
  { id: 12, label: "Kampung Decor", category: "Ambience", aspect: "portrait" },
];

const aspectClass: Record<GalleryItem["aspect"], string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  video: "aspect-video",
};

export function GalleryGrid() {
  const [filter, setFilter] = useState<Category>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const filtered = filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              filter === cat
                ? "border-terracotta bg-terracotta text-cream"
                : "border-border text-muted-foreground hover:bg-muted"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-2 gap-4 sm:columns-3">
        {filtered.map((item) => (
          <motion.button
            key={item.id}
            layout
            onClick={() => setSelected(item)}
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              "group relative mb-4 block w-full overflow-hidden rounded-xl bg-gray-200",
              aspectClass[item.aspect]
            )}
          >
            <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">
              {item.label}
            </div>
            <div className="absolute inset-0 flex items-end bg-terracotta/0 p-3 opacity-0 transition-all group-hover:bg-terracotta/30 group-hover:opacity-100">
              <span className="text-sm font-medium text-cream">{item.label}</span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex aspect-video w-full max-w-2xl items-center justify-center rounded-2xl bg-gray-200"
            >
              <span className="text-sm font-medium text-gray-500">{selected.label}</span>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 rounded-full bg-black/40 p-1.5 text-white hover:bg-black/60"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
