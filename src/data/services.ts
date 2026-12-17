export type ServiceCategory = "cuts-styling" | "colour-extensions" | "treatments-perms" | "nails-beauty";

export interface Service {
  id: number;
  category: ServiceCategory;
  catLabel: string;
  icon: string;
  name: string;
  badge: string;
  desc: string;
}

export interface CategoryGroup {
  key: ServiceCategory;
  label: string;
  count: number;
}

export const CATEGORIES: CategoryGroup[] = [
  { key: "cuts-styling", label: "Cuts & Styling", count: 6 },
  { key: "colour-extensions", label: "Colour & Extensions", count: 3 },
  { key: "treatments-perms", label: "Hair Treatments & Perms", count: 4 },
  { key: "nails-beauty", label: "Nails & Beauty", count: 2 },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    category: "cuts-styling",
    catLabel: "Cuts & Styling",
    icon: "✂️",
    name: "Hairdresser",
    badge: "Price on consultation",
    desc: "Full-service unisex hairdressing consultations, tailored styling, and complete hair makeovers by experienced stylists.",
  },
  {
    id: 2,
    category: "cuts-styling",
    catLabel: "Cuts & Styling",
    icon: "✂️",
    name: "Hair Cuts",
    badge: "Request quote",
    desc: "Precision scissor and clipper hair cuts for ladies, gents, and children—shaped to suit your face and hair texture.",
  },
  {
    id: 3,
    category: "cuts-styling",
    catLabel: "Cuts & Styling",
    icon: "💇",
    name: "Fringe trim",
    badge: "Request quote",
    desc: "Quick, neat fringe and bang shaping between full appointments to keep your frame looking fresh and balanced.",
  },
  {
    id: 4,
    category: "cuts-styling",
    catLabel: "Cuts & Styling",
    icon: "💨",
    name: "Blow Waves",
    badge: "Price on consultation",
    desc: "Volume-boosting salon wash and smooth or bouncy blow wave finish for everyday confidence or special occasions.",
  },
  {
    id: 5,
    category: "cuts-styling",
    catLabel: "Cuts & Styling",
    icon: "✨",
    name: "Hairstyling",
    badge: "Price on consultation",
    desc: "Custom heat styling, sleek straightening, soft waves, and event-ready hair finishes tailored to your look.",
  },
  {
    id: 6,
    category: "cuts-styling",
    catLabel: "Cuts & Styling",
    icon: "👑",
    name: "Updos",
    badge: "Price on consultation",
    desc: "Elegant bridal, matric farewell, and evening updos secured to last throughout your special celebration.",
  },
  {
    id: 7,
    category: "colour-extensions",
    catLabel: "Colour & Extensions",
    icon: "🎨",
    name: "Hair colouring",
    badge: "Price on consultation",
    desc: "Rich all-over permanent or semi-permanent colour, root touch-ups, and grey blending formulated for vibrant shine.",
  },
  {
    id: 8,
    category: "colour-extensions",
    catLabel: "Colour & Extensions",
    icon: "🌟",
    name: "Highlights",
    badge: "Price on consultation",
    desc: "Sun-kissed foils, dimensional streaks, and custom brightening tones blended seamlessly with your natural base.",
  },
  {
    id: 9,
    category: "colour-extensions",
    catLabel: "Colour & Extensions",
    icon: "💁‍♀️",
    name: "Hair extensions",
    badge: "Price on consultation",
    desc: "Added length, fullness, and volume with professional hair extension fitting, blending, and maintenance care.",
  },
  {
    id: 10,
    category: "treatments-perms",
    catLabel: "Hair Treatments & Perms",
    icon: "🌿",
    name: "Treatments",
    badge: "Price on consultation",
    desc: "Restorative salon hair masks, scalp nourishment, and deep-conditioning repair for dry or heat-stressed hair.",
  },
  {
    id: 11,
    category: "treatments-perms",
    catLabel: "Hair Treatments & Perms",
    icon: "🍯",
    name: "Sweet Treatments",
    badge: "Price on consultation",
    desc: "Indulgent moisture-locking salon treatment leaving hair silky, soft, fragrant, and effortlessly manageable.",
  },
  {
    id: 12,
    category: "treatments-perms",
    catLabel: "Hair Treatments & Perms",
    icon: "🌀",
    name: "Curly hair",
    badge: "Price on consultation",
    desc: "Dedicated curl shaping, hydration, and frizz-control styling designed to define and celebrate natural curls.",
  },
  {
    id: 13,
    category: "treatments-perms",
    catLabel: "Hair Treatments & Perms",
    icon: "〰️",
    name: "Perms",
    badge: "Price on consultation",
    desc: "Long-lasting body, soft waves, or defined curls created with modern, gentle salon perm techniques.",
  },
  {
    id: 14,
    category: "nails-beauty",
    catLabel: "Nails & Beauty",
    icon: "💅",
    name: "Manicure",
    badge: "Request quote",
    desc: "Precision nail shaping, gentle cuticle care, hand massage, and glossy classic or gel polish application.",
  },
  {
    id: 15,
    category: "nails-beauty",
    catLabel: "Nails & Beauty",
    icon: "🦶",
    name: "Pedicure",
    badge: "Request quote",
    desc: "Relaxing foot soak, exfoliation, heel smoothing, nail tidy, and long-lasting polish finish.",
  },
];

export const SERVICE_COUNT = SERVICES.length;

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return SERVICES.filter((s) => s.category === category);
}

export function getServiceById(id: number): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function getServiceByName(name: string): Service | undefined {
  return SERVICES.find((s) => s.name === name);
}
