export interface DayHours {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

export interface Salon {
  name: string;
  tagline: string;
  establishedYear: number;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  facebookUrl: string;
  googleRating: number;
  googleReviewCount: number;
  mapsEmbedUrl: string;
  mapsDirectionsUrl: string;
  amenities: string[];
  hours: DayHours[];
}

export const salon: Salon = {
  name: "Hair Junction & Beauty",
  tagline: "Unisex Hair & Beauty Salon • Springsgate Shopping Centre",
  establishedYear: 2009,
  address: "Shop 13, Springsgate Shopping Centre, Cnr. Paul Kruger Rd & Connaught Ave, Geduld, Springs, 1559",
  phoneDisplay: "011 362 3302",
  phoneHref: "tel:+27113623302",
  whatsappNumber: "",
  facebookUrl: "https://www.facebook.com/HairJunctionAndBeauty/",
  googleRating: 4.3,
  googleReviewCount: 31,
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Springsgate%20Shopping%20Centre,%20Geduld,%20Springs,%201559&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hair+Junction+%26+Beauty+Shop+13+Springsgate+Shopping+Centre+Springs",
  amenities: [
    "Wheelchair-Accessible Entrance & Parking",
    "On-Site Restroom",
    "Credit & Debit Cards",
    "NFC Tap-to-Pay",
  ],
  hours: [
    { day: "Monday", open: "08:30", close: "17:30", closed: false },
    { day: "Tuesday", open: "08:30", close: "17:30", closed: false },
    { day: "Wednesday", open: "08:30", close: "17:30", closed: false },
    { day: "Thursday", open: "08:30", close: "17:30", closed: false },
    { day: "Friday", open: "08:30", close: "18:00", closed: false },
    { day: "Saturday", open: "08:00", close: "16:00", closed: false },
    { day: "Sunday", open: "–", close: "–", closed: true },
  ],
};

export const SALON_NAME = salon.name;
export const ESTABLISHED_YEAR = salon.establishedYear;
