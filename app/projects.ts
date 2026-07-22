export type Project = {
  slug: string;
  name: string;
  location: string;
  units: string;
  status: string;
  completion: string;
  image: string;
  summary: string;
  features: string[];
};

export const projects: Project[] = [
  {
    slug: "harar-horizon",
    name: "Harar Horizon",
    location: "Addis Ababa, Ethiopia",
    units: "60",
    status: "Mid-luxury residences",
    completion: "Completed",
    image: "https://ovid-realestates.com/wp-content/uploads/2023/11/hh-int-2-1.webp",
    summary: "A considered apartment community designed for connected urban living, with generous interiors and an address close to the life of Addis Ababa.",
    features: ["Central location", "Refined interiors", "Secure parking", "Resident amenities"],
  },
  {
    slug: "african-heights",
    name: "African Heights",
    location: "Addis Ababa, Ethiopia",
    units: "324",
    status: "Contemporary apartments",
    completion: "In development",
    image: "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-4bd-int-4.webp",
    summary: "Modern city homes combining spacious planning, considered materials and the convenience of a strategically connected Addis Ababa location.",
    features: ["Generous floor plans", "City views", "Modern amenities", "Private parking"],
  },
  {
    slug: "kings-towers",
    name: "Kings’ Towers",
    location: "Addis Ababa, Ethiopia",
    units: "1,740",
    status: "Luxury mixed-use district",
    completion: "2026",
    image: "https://ovid-realestates.com/wp-content/uploads/2024/04/OGGC-CLR_RND-1-1.jpg",
    summary: "A landmark mixed-use development across 49,600 square metres, bringing residences, commerce, wellness and expansive greenery into one elevated urban address.",
    features: ["19-storey architecture", "Club & wellness", "Spectacular views", "Smart apartments"],
  },
  {
    slug: "chaka-housing",
    name: "Chaka Housing",
    location: "Addis Ababa, Ethiopia",
    units: "1,990",
    status: "Forest urban community",
    completion: "2026",
    image: "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-4bd-int-6.webp",
    summary: "A serene urban community set within nine hectares of green space, balancing contemporary apartment living with landscape, education and recreation.",
    features: ["Nine-hectare setting", "Outdoor recreation", "Play areas", "Sustainable landscape"],
  },
  {
    slug: "ovid-gellan-gurra",
    name: "Ovid Gellan Gurra",
    location: "Addis Ababa, Ethiopia",
    units: "60,000",
    status: "Future urban district",
    completion: "Masterplan",
    image: "https://ovid-realestates.com/wp-content/uploads/2024/04/OGGC-CLR_RND-1-1.jpg",
    summary: "A visionary and inclusive urban ecosystem where 60,000 homes, greenways and essential services come together to make sustainable city living attainable.",
    features: ["Central greenways", "Integrated services", "Neighbourhood parks", "Diverse homes"],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
