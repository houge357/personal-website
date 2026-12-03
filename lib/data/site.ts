export const site = {
  name: "Caihuahou",
  title: "Photographer",
  tagline: "Quiet photographs of light, place, and people.",
  email: "caihuahou@gmail.com",
  // Short, first-person introduction shown in the hero.
  intro:
    "I'm a photographer working with natural light. I make understated, considered images — portraits, landscapes, and everyday scenes — with an eye toward stillness and honest detail.",
}

export type Photo = {
  id: string
  src: string
  alt: string
  caption: string
  // Aspect ratio for the gallery tile, e.g. "3/4", "4/5", "1/1".
  aspect: string
  // File the owner should drop in to replace the placeholder.
  replaceWith: string
}

// Placeholder photos. Replace each `src` in public/photos with the real image
// and update `caption`/`alt`. `replaceWith` names the intended file so the
// owner knows exactly where each finished photograph belongs.
export const photos: Photo[] = [
  {
    id: "p-01",
    src: "/photos/p-01.svg",
    alt: "Placeholder for a portrait photograph",
    caption: "Portrait",
    aspect: "3/4",
    replaceWith: "p-01.jpg",
  },
  {
    id: "p-02",
    src: "/photos/p-02.svg",
    alt: "Placeholder for a landscape photograph",
    caption: "Landscape",
    aspect: "4/3",
    replaceWith: "p-02.jpg",
  },
  {
    id: "p-03",
    src: "/photos/p-03.svg",
    alt: "Placeholder for a street photograph",
    caption: "Street",
    aspect: "1/1",
    replaceWith: "p-03.jpg",
  },
  {
    id: "p-04",
    src: "/photos/p-04.svg",
    alt: "Placeholder for an architectural photograph",
    caption: "Architecture",
    aspect: "3/4",
    replaceWith: "p-04.jpg",
  },
  {
    id: "p-05",
    src: "/photos/p-05.svg",
    alt: "Placeholder for a still life photograph",
    caption: "Still life",
    aspect: "1/1",
    replaceWith: "p-05.jpg",
  },
  {
    id: "p-06",
    src: "/photos/p-06.svg",
    alt: "Placeholder for a travel photograph",
    caption: "Travel",
    aspect: "4/3",
    replaceWith: "p-06.jpg",
  },
  {
    id: "p-07",
    src: "/photos/p-07.svg",
    alt: "Placeholder for a documentary photograph",
    caption: "Documentary",
    aspect: "3/4",
    replaceWith: "p-07.jpg",
  },
  {
    id: "p-08",
    src: "/photos/p-08.svg",
    alt: "Placeholder for a detail photograph",
    caption: "Detail",
    aspect: "1/1",
    replaceWith: "p-08.jpg",
  },
]

export type PriceTier = {
  name: string
  price: string
  unit: string
  description: string
  features: string[]
  highlighted?: boolean
}

export const pricing: PriceTier[] = [
  {
    name: "Session",
    price: "—",
    unit: "by request",
    description:
      "A single sitting for a portrait or a small set of images, natural light.",
    features: [
      "One location, up to two hours",
      "A set of edited, retouched frames",
      "Private online gallery",
    ],
  },
  {
    name: "Half-day",
    price: "—",
    unit: "by request",
    description:
      "A longer session for a project, event, or a fuller set of images.",
    features: [
      "Up to four hours on location",
      "A larger selection of edited frames",
      "Private online gallery",
      "Print-ready files",
    ],
    highlighted: true,
  },
  {
    name: "Project",
    price: "—",
    unit: "by request",
    description:
      "Commissioned work for a defined outcome — a series, a publication, or a brand.",
    features: [
      "Scoped to the brief",
      "Art direction and planning",
      "Delivery in the formats you need",
      "Usage rights agreed up front",
    ],
  },
]
