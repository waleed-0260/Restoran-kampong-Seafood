"use client";

import { motion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { useCartStore } from "@/lib/store/cartStore";
import type { MenuItem } from "@/lib/data/menu";

export function DishCard({ item }: { item: MenuItem }) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = () => {
    addItem({ id: item.id, name: item.name, price: item.price });
    toast.success("Added to order!", { description: item.name });
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      <div className="p-3 pb-0">
        <PlaceholderImage aspectRatio="square" label={item.name} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-base font-semibold">{item.name}</h3>
          {item.mustTry && (
            <Badge className="shrink-0 bg-gold text-foreground hover:bg-gold">
              Must Try
            </Badge>
          )}
        </div>
        <p className="flex-1 text-sm text-muted-foreground">{item.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-heading text-lg font-semibold text-terracotta">
            RM {item.price.toFixed(2)}
          </span>
          <Button
            onClick={handleAdd}
            size="sm"
            className="bg-terracotta text-cream hover:bg-terracotta-dark"
          >
            Add to Order
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
