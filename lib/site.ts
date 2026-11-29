export const site = {
  name: "IQ Photography Oyo",
  url: "https://iqphotographyoyo.vercel.app",
  address: {
    street: "3rd Floor, Kamil Building",
    area: "Tengba",
    city: "Oyo",
    region: "Oyo State",
    country: "NG",
  },
  addressLine: "3rd Floor, Kamil Building, Tengba, Oyo",
  hours: "8am – 6pm Daily",
  phoneDisplay: "0705 488 7791",
  phoneE164: "+2347054887791",
  whatsappNumber: "2347054887791",
  instagram: { handle: "@iqphotosoyotown", url: "https://instagram.com/iqphotosoyotown" },
  facebook: {
    name: "IQ Photos Oyo Town",
    url: "https://www.facebook.com/search/top?q=IQ%20Photos%20Oyo%20Town",
  },
  rating: { value: 4.1, count: 40 },
  motto: "God 1st, Then God.",
} as const;

export const DEFAULT_MESSAGE =
  "Hello IQ Photography Oyo, I'd like to reserve a session.";

/** WhatsApp click-to-chat link with a prefilled message. */
export function waLink(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const sessionMessage = (session: string) =>
  `Hello IQ Photography Oyo, I'd like to reserve a ${session} session. What dates are available?`;

export const mapsQuery = encodeURIComponent(`IQ Photography, Kamil Building, Tengba, Oyo, Nigeria`);

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#collections", label: "Collections" },
  { href: "#services", label: "Services" },
  { href: "#services", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export const thumbs = [
  { src: "/photos/gele-coral-beads.jpg", alt: "Gele and coral beads" },
  { src: "/photos/purple-glam.jpg", alt: "Purple glam" },
  { src: "/photos/black-dress-red-flowers.jpg", alt: "Black dress, red flowers" },
  { src: "/photos/plum-dress-brown-set.jpg", alt: "Plum dress" },
  { src: "/photos/sunglasses-glam.jpg", alt: "Sunglasses glam" },
];

// Prices unknown: keep [PRICE] placeholder until the client confirms.
export const services = [
  { name: "Glam Beauty Portraits", price: "[PRICE]", photo: "/photos/sunglasses-glam.jpg" },
  { name: "Birthday Editorials", price: "[PRICE]", photo: "/photos/purple-glam.jpg" },
  { name: "Traditional & Bridal", price: "[PRICE]", photo: "/photos/gele-coral-beads.jpg" },
  { name: "Pre-Wedding Stories", price: "[PRICE]", photo: "/photos/white-arch-gown.jpg" },
  { name: "Family & Anniversary", price: "[PRICE]", photo: "/photos/agbada-white-set.jpg" },
  { name: "Passport & ID Photos", price: "[PRICE]", photo: "/photos/hijab-portrait.jpg" },
];
