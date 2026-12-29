export interface DayHours {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

export interface Salon {
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  shortAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  whatsappNumber: string;
  socialHandle: string;
  socialUrl: string;
  googleRating: number;
  googleReviewCount: number;
  mapsEmbedUrl: string;
  mapsDirectionsUrl: string;
  amenities: string[];
  hours: DayHours[];
}

export const salon: Salon = {
  name: "Velour Hair & Beauty",
  shortName: "Velour",
  tagline: "Modern Hair, Nails & Beauty Studio",
  address: "123 Example Street, Johannesburg (Demo Location)",
  shortAddress: "123 Example Street",
  phoneDisplay: "+27 (0)00 000 0000",
  phoneHref: "tel:+27000000000",
  email: "hello@velourstudio-demo.co.za",
  emailHref: "mailto:hello@velourstudio-demo.co.za",
  whatsappNumber: "",
  socialHandle: "@velourstudio.demo",
  socialUrl: "#",
  googleRating: 4.8,
  googleReviewCount: 31,
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Johannesburg,%20South%20Africa&t=&z=13&ie=UTF8&iwloc=&output=embed",
  mapsDirectionsUrl: "#location",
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
export const SALON_SHORT_NAME = salon.shortName;
