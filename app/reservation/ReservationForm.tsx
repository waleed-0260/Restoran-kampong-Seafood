"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { restaurantInfo, whatsappReservationLink } from "@/lib/data/info";

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [session, setSession] = useState("");
  const [occasion, setOccasion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <a href={whatsappReservationLink} target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="w-full gap-2 bg-forest text-cream hover:bg-forest-dark">
            <MessageCircle className="h-5 w-5" /> Reserve via WhatsApp
          </Button>
        </a>
        <a href={`tel:${restaurantInfo.phones[0].replace(/\s/g, "")}`}>
          <Button size="lg" variant="outline" className="w-full gap-2 border-terracotta text-terracotta hover:bg-terracotta/10">
            <Phone className="h-5 w-5" /> Call {restaurantInfo.phones[0]}
          </Button>
        </a>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-heading text-lg font-semibold">Private Function Room</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Karaoke-equipped private rooms, ideal for 10&ndash;50 pax. Contact us for packages and pricing.
          </p>
        </div>

        <p className="text-sm font-medium text-terracotta">
          We are closed every {restaurantInfo.hours.closed}.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center gap-3 py-16 text-center"
            >
              <CheckCircle2 className="h-14 w-14 text-forest" />
              <p className="font-heading text-lg font-semibold">Reservation request sent!</p>
              <p className="text-sm text-muted-foreground">
                We&apos;ll confirm with you shortly by phone or WhatsApp.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              <Input required placeholder="Full name" />
              <Input required type="tel" placeholder="Phone number" />
              <div className="grid grid-cols-2 gap-4">
                <Input required type="date" />
                <Select value={session} onValueChange={(v) => setSession(v ?? "")}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Session" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lunch">Lunch (11:30AM–2:30PM)</SelectItem>
                    <SelectItem value="dinner">Dinner (5:30PM–11:30PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Input required type="number" min={1} placeholder="Party size" />
              <Select value={occasion} onValueChange={(v) => setOccasion(v ?? "")}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Occasion" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="family">Family Dinner</SelectItem>
                  <SelectItem value="birthday">Birthday</SelectItem>
                  <SelectItem value="corporate">Corporate Event</SelectItem>
                  <SelectItem value="karaoke">Function Room with Karaoke</SelectItem>
                </SelectContent>
              </Select>
              <Button type="submit" size="lg" className="mt-2 bg-terracotta text-cream hover:bg-terracotta-dark">
                Submit Reservation
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
