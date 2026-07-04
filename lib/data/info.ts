export const restaurantInfo = {
  name: "Restoran Kampung Seafood",
  subName: "Parit Jawa",
  tagline: "From Ocean to Plate, Pork-Free Pleasure",
  subTagline: "Live Seafood, Affordable Prices",
  address: "27, 29 & 31, Jalan SS 22/23, Damansara Jaya, 47400 Petaling Jaya, Selangor",
  phones: ["+60 12-512 3315", "+60 3-7732 7773"],
  whatsapp: "60125123315",
  email: "kampungseafoodpj@gmail.com",
  rating: 4.8,
  reviewCount: 1078,
  fbRating: 4.2,
  hours: {
    lunch: "11:30 AM – 2:30 PM",
    dinner: "5:30 PM – 11:30 PM",
    closed: "Monday",
  },
  instagram: "https://instagram.com/kampungseafood_paritjawa",
  instagramHandle: "@kampungseafood_paritjawa",
  facebook: "https://facebook.com",
  mapsUrl: "https://maps.google.com/?q=Restoran+Kampung+Seafood+Parit+Jawa+Damansara+Jaya",
} as const;

export const whatsappReservationLink = `https://wa.me/${restaurantInfo.whatsapp}?text=${encodeURIComponent(
  "Hi, I'd like to make a reservation at Kampung Seafood Parit Jawa"
)}`;
