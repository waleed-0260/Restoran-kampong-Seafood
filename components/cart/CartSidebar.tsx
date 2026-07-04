"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, UtensilsCrossed, CheckCircle2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { useCartStore } from "@/lib/store/cartStore";

export function CartSidebar() {
  const {
    items,
    isOpen,
    instructions,
    closeCart,
    setInstructions,
    updateQty,
    removeItem,
    subtotal,
    clearCart,
  } = useCartStore();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderType, setOrderType] = useState<"Dine-in" | "Takeaway" | "Delivery">("Dine-in");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [time, setTime] = useState("");

  const total = subtotal();
  const serviceCharge = total * 0.1;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      clearCart();
      setSuccess(false);
      setCheckoutOpen(false);
      closeCart();
      setName("");
      setPhone("");
      setTime("");
    }, 1800);
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
        <SheetContent side="right" className="flex flex-col">
          <SheetHeader>
            <SheetTitle>Your Order</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4">
            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center gap-3 py-16 text-center text-muted-foreground"
              >
                <UtensilsCrossed className="h-10 w-10 text-terracotta/50" />
                <p className="text-sm">Your table awaits... add some dishes!</p>
              </motion.div>
            ) : (
              <ul className="flex flex-col gap-4">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-3"
                    >
                      <PlaceholderImage aspectRatio="square" className="w-16 shrink-0" />
                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium">{item.name}</p>
                          <button
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground hover:text-terracotta" />
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          RM {item.price.toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="rounded-full border border-border p-1 hover:bg-muted"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <motion.span
                            key={item.qty}
                            initial={{ scale: 1.3 }}
                            animate={{ scale: 1 }}
                            className="w-6 text-center text-sm"
                          >
                            {item.qty}
                          </motion.span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="rounded-full border border-border p-1 hover:bg-muted"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}

            {items.length > 0 && (
              <div className="mt-4">
                <label className="text-xs font-medium text-muted-foreground">
                  Special instructions
                </label>
                <Textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Less spicy, no coriander, etc."
                  className="mt-1"
                />
              </div>
            )}
          </div>

          {items.length > 0 && (
            <SheetFooter>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">RM {total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                10% service charge applies (RM {serviceCharge.toFixed(2)})
              </p>
              <Button
                onClick={() => setCheckoutOpen(true)}
                className="w-full bg-terracotta text-cream hover:bg-terracotta-dark"
              >
                Place Order
              </Button>
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}>
        <DialogContent>
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-8 text-center"
            >
              <CheckCircle2 className="h-14 w-14 text-forest" />
              <p className="font-heading text-lg font-semibold">Order placed!</p>
              <p className="text-sm text-muted-foreground">
                We&apos;re getting your kampung feast ready.
              </p>
            </motion.div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Complete Your Order</DialogTitle>
              </DialogHeader>
              <form onSubmit={handlePlaceOrder} className="flex flex-col gap-3">
                <div className="flex gap-2">
                  {(["Dine-in", "Takeaway", "Delivery"] as const).map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setOrderType(type)}
                      className={`flex-1 rounded-lg border px-2 py-1.5 text-xs font-medium ${
                        orderType === type
                          ? "border-terracotta bg-terracotta/10 text-terracotta"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <Input
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  required
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <Input
                  required
                  placeholder="Preferred time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
                <Button
                  type="submit"
                  className="mt-1 w-full bg-terracotta text-cream hover:bg-terracotta-dark"
                >
                  Confirm Order — RM {(total + serviceCharge).toFixed(2)}
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
