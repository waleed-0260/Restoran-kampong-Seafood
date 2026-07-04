"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DishCard } from "@/components/menu/DishCard";
import { menuCategories, menuItems } from "@/lib/data/menu";

export function MenuTabs() {
  return (
    <Tabs defaultValue={menuCategories[0]} className="mt-8">
      <TabsList className="sticky top-16 z-30 h-auto w-full flex-wrap justify-start gap-1 bg-cream/95 p-1.5 backdrop-blur-sm">
        {menuCategories.map((cat) => (
          <TabsTrigger key={cat} value={cat} className="px-3 py-1.5">
            {cat}
          </TabsTrigger>
        ))}
      </TabsList>

      {menuCategories.map((cat) => (
        <TabsContent key={cat} value={cat} className="mt-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems
              .filter((item) => item.category === cat)
              .map((item) => (
                <DishCard key={item.id} item={item} />
              ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
