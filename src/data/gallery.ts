export interface GalleryItem {
  id: number;
  tag: string;
  title: string;
  img: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 0,
    tag: "Salon Interior",
    title: "Modern Styling Stations at Springsgate",
    img: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 1,
    tag: "Hair colouring & Highlights",
    title: "Dimensional Highlights & Soft Waves",
    img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    tag: "Hair Cuts & Blow Waves",
    title: "Precision Unisex Hairdressing",
    img: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    tag: "Updos & Hairstyling",
    title: "Bridal & Special Occasion Updos",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    tag: "Manicure & Pedicure",
    title: "Glossy Manicure & Nail Care",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    tag: "Curly hair & Treatments",
    title: "Healthy Shine & Sweet Treatments",
    img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80",
  },
];

export const DEFAULT_HERO_IMG =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=85";

export const GALLERY_COUNT = GALLERY_ITEMS.length;

export function getGalleryItem(id: number): GalleryItem | undefined {
  return GALLERY_ITEMS.find((item) => item.id === id);
}
