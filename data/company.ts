export interface PhoneContact {
  id: string;
  number: string;
  href: string;
  /** Neutral, factual label (line type). Who answers which number is not confirmed: no names or roles. */
  label: string;
}

export const companyData = {
  name: "Bosetti Serramenti",
  foundedText: "da oltre trent'anni",
  address: {
    street: "Via Madonnina 11",
    postalCode: "25018",
    city: "Montichiari",
    province: "BS",
    full: "Via Madonnina 11, 25018 Montichiari (BS)",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Bosetti+Serramenti+Via+Madonnina+11+25018+Montichiari+BS",
    embedUrl:
      "https://www.google.com/maps?q=Bosetti+Serramenti,+Via+Madonnina+11,+25018+Montichiari+BS&output=embed",
  },
  email: "info@bosettiserramenti.com",
  whatsapp: {
    number: "339 3330834",
    url: "https://wa.me/393393330834?text=Ciao%2C%20vorrei%20informazioni%20per%20un%20sopralluogo%20gratuito.",
  },
  phones: [
    {
      id: "fisso",
      number: "030 961983",
      href: "tel:+39030961983",
      label: "Telefono fisso",
    },
    {
      id: "cellulare-whatsapp",
      number: "339 3330834",
      href: "tel:+393393330834",
      label: "Cellulare · anche WhatsApp",
    },
    {
      id: "cellulare",
      number: "338 3309567",
      href: "tel:+393383309567",
      label: "Cellulare",
    },
  ] as PhoneContact[],
  hours: [
    { days: "Lunedì – Venerdì", time: "8:00–12:00 · 14:00–18:00" },
    { days: "Sabato", time: "8:00–12:00" },
    { days: "Domenica", time: "Chiuso" },
  ],
  socials: {
    facebook: "https://www.facebook.com/BosettiSerramenti/",
    instagram: "https://www.instagram.com/bosettiserramenti/",
  },
  googleRating: {
    score: "4,9",
    count: 39,
    url: "https://www.google.com/maps/search/?api=1&query=Bosetti+Serramenti+Montichiari",
  },
};
