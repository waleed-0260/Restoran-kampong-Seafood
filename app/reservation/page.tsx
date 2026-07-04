import type { Metadata } from "next";
import { ReservationForm } from "./ReservationForm";

export const metadata: Metadata = {
  title: "Reservation | Restoran Kampung Seafood Parit Jawa",
  description: "Reserve a table or private function room at Kampung Seafood Parit Jawa via WhatsApp, call, or form.",
};

export default function ReservationPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">Reserve a Table</h1>
          <p className="mt-2 text-muted-foreground">
            We&apos;d love to host your family gathering, celebration, or event.
          </p>
        </div>
        <div className="mt-10">
          <ReservationForm />
        </div>
      </div>
    </div>
  );
}
