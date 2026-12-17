export interface Review {
  id: number;
  name: string;
  initials: string;
  rating: number;
  source: string;
  text: string;
  role: string;
}

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Michelle L.",
    initials: "ML",
    rating: 5,
    source: "Google Review",
    text:
      "Always friendly service and great attention to detail. Whether it's a fringe trim, blow wave, or full colour and highlights, they really listen to what you want.",
    role: "Regular Hair & Colour Client",
  },
  {
    id: 2,
    name: "Deon V.",
    initials: "DV",
    rating: 5,
    source: "Google Review",
    text:
      "Super convenient location right at Springsgate Shopping Centre with easy parking. Great unisex hair cuts for the whole family at fair prices.",
    role: "Springs Local",
  },
  {
    id: 3,
    name: "Thandi N.",
    initials: "TN",
    rating: 5,
    source: "Google Review",
    text:
      "Warm, welcoming atmosphere and clean salon. Love that I can get my manicure, pedicure, and hair treatment done in one stop.",
    role: "Nails & Hair Care Client",
  },
];

export const GOOGLE_RATING = 4.3;
export const GOOGLE_REVIEW_COUNT = 31;
export const REVIEW_COUNT = REVIEWS.length;

export function getReviewById(id: number): Review | undefined {
  return REVIEWS.find((r) => r.id === id);
}
