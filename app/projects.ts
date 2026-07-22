export type ProjectStat = { label: string; value: string };
export type HomeType = { name: string; detail: string };

export type Project = {
  slug: string;
  name: string;
  location: string;
  units: string;
  status: string;
  completion: string;
  image: string;
  video?: string;
  gallery: string[];
  summary: string;
  narrative: string[];
  stats: ProjectStat[];
  features: string[];
  amenities: string[];
  homeTypes: HomeType[];
};

export const projects: Project[] = [
  {
    slug: "harar-horizon",
    name: "Harar Horizon",
    location: "Addis Ababa, Ethiopia",
    units: "60",
    status: "Mid-luxury residences",
    completion: "Completed",
    image: "https://ovid-realestates.com/wp-content/uploads/2023/11/main-top.webp",
    video: "https://ovid-realestates.com/wp-content/uploads/2024/01/Harar-Horizons.mp4",
    gallery: [
      "https://ovid-realestates.com/wp-content/uploads/2023/11/hh-int-2-1.webp",
      "https://ovid-realestates.com/wp-content/uploads/2023/11/hh-int-2-3.webp",
      "https://ovid-realestates.com/wp-content/uploads/2025/12/photo_2025-12-23_20-32-15.jpg",
    ],
    summary: "A considered apartment community designed for connected urban living, with generous interiors and an address close to the life of Addis Ababa.",
    narrative: [
      "Harar Horizon brings a quieter, more considered expression of apartment living to a strategic Addis Ababa address.",
      "The project pairs contemporary planning with refined interiors, resident amenities and the everyday reassurance of a professionally managed community.",
    ],
    stats: [
      { label: "Residences", value: "60" },
      { label: "Setting", value: "Urban" },
      { label: "Positioning", value: "Mid-luxury" },
      { label: "Status", value: "Completed" },
    ],
    features: ["Central location", "Refined interiors", "Spectacular views", "Smart apartment technology", "Ecological materials", "Secure underground parking", "Club & wellness", "CCTV security"],
    amenities: ["Resident lobby", "Wellness facilities", "Secure parking", "Controlled access", "Bright living spaces", "Professional management"],
    homeTypes: [
      { name: "Two bedroom", detail: "Balanced city living for couples and small families." },
      { name: "Three bedroom", detail: "Generous family residences with flexible social space." },
    ],
  },
  {
    slug: "african-heights",
    name: "African Heights",
    location: "Addis Ababa, Ethiopia",
    units: "324",
    status: "Contemporary apartments",
    completion: "2025",
    image: "https://ovid-realestates.com/wp-content/uploads/2023/12/main-header-scaled.webp",
    video: "https://ovid-realestates.com/wp-content/uploads/2024/01/African-Heights-2.mp4",
    gallery: [
      "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-4bd-int-4.webp",
      "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-4bd-int-6.webp",
      "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-3bd-2-int-10.webp",
      "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-3bd-1-int-5.webp",
    ],
    summary: "Modern city homes combining spacious planning, considered materials and the convenience of a strategically connected Addis Ababa location.",
    narrative: [
      "African Heights is conceived as a complete residential address: bright apartments, purposeful shared spaces and services that make daily life simpler.",
      "Across 324 homes, the development balances a strong architectural identity with privacy, security and views over the evolving city.",
    ],
    stats: [
      { label: "Apartments", value: "324" },
      { label: "Site area", value: "4,161 m²" },
      { label: "Parking", value: "349" },
      { label: "Completion", value: "2025" },
    ],
    features: ["Award-winning design", "Spectacular views", "Smart apartments", "Ecological materials", "Club & wellness", "Underground parking", "CCTV security", "Central location"],
    amenities: ["Reception", "Residents’ lounge", "Fitness & wellness", "Underground parking", "CCTV surveillance", "Lift access"],
    homeTypes: [
      { name: "Two bedroom", detail: "Efficient, light-filled apartments for modern urban life." },
      { name: "Three bedroom", detail: "Spacious homes shaped around family life and entertaining." },
      { name: "Four bedroom", detail: "The most generous layouts with multiple living zones." },
    ],
  },
  {
    slug: "kings-towers",
    name: "Kings’ Towers",
    location: "Addis Ababa, Ethiopia",
    units: "1,740",
    status: "Luxury mixed-use district",
    completion: "2026",
    image: "https://ovid-realestates.com/wp-content/uploads/2024/02/Main-Header-01.webp",
    video: "https://ovid-realestates.com/wp-content/uploads/2024/02/King-Unified-Intro.mp4",
    gallery: [
      "https://ovid-realestates.com/wp-content/uploads/2024/02/02_22-Photo.webp",
      "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-4bd-int-4.webp",
      "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-4bd-int-6.webp",
    ],
    summary: "A landmark mixed-use development across 49,600 square metres, bringing residences, commerce, wellness and expansive greenery into one elevated urban address.",
    narrative: [
      "Set in the heart of Addis Ababa, Kings’ Towers is a high-rise mixed-use destination spanning residential blocks, commercial spaces, basement parking and an expansive landscape.",
      "Nineteen-storey architecture and smart-home thinking come together to raise the standard of comfort, convenience and contemporary urban life.",
    ],
    stats: [
      { label: "Apartments", value: "1,740" },
      { label: "Site area", value: "49,600 m²" },
      { label: "Parking", value: "1,854" },
      { label: "Completion", value: "2026" },
    ],
    features: ["Central location", "Award-winning design", "Spectacular views", "Smart apartments", "Ecological materials", "Club & wellness", "Underground parking", "Security as priority"],
    amenities: ["Reception area", "Café", "CCTV surveillance", "Parking per apartment", "Wellness club", "Landscaped grounds"],
    homeTypes: [
      { name: "Two bedroom", detail: "A composed urban home with bright, flexible living areas." },
      { name: "Three bedroom", detail: "Family residences with generous views and social space." },
    ],
  },
  {
    slug: "chaka-housing",
    name: "Chaka Housing",
    location: "Addis Ababa, Ethiopia",
    units: "1,900",
    status: "Forest urban community",
    completion: "2026",
    image: "https://ovid-realestates.com/wp-content/uploads/2024/02/video-cover.webp",
    video: "https://ovid-realestates.com/wp-content/uploads/2024/02/Chaka-Housing-Project.mp4",
    gallery: [
      "https://ovid-realestates.com/wp-content/uploads/2024/02/video-cover.webp",
      "https://ovid-realestates.com/wp-content/uploads/2023/12/ah-3bd-1-int-5.webp",
      "https://ovid-realestates.com/wp-content/uploads/2023/11/hh-int-2-3.webp",
    ],
    summary: "A serene urban community set within nine hectares of green space, balancing contemporary apartment living with landscape, education and recreation.",
    narrative: [
      "Chaka Housing is envisioned as a forest sanctuary within the city—an approximately nine-hectare community where landscape is part of daily life.",
      "Homes are supported by retail, nearby education and recreation, creating a connected neighbourhood with a strong commitment to environmental sustainability.",
    ],
    stats: [
      { label: "Apartments", value: "1,900" },
      { label: "Residential", value: "313,200 m²" },
      { label: "Commercial", value: "16,995 m²" },
      { label: "Completion", value: "2026" },
    ],
    features: ["Forest setting", "Award-winning design", "Outdoor recreation", "Smart apartments", "Ecological materials", "Club & wellness", "Underground parking", "CCTV security"],
    amenities: ["Kids’ playgrounds", "Outdoor recreation", "Fitness facilities", "CCTV surveillance", "Parking", "Open green areas"],
    homeTypes: [
      { name: "One bedroom", detail: "Compact, efficient homes connected to every amenity." },
      { name: "Two bedroom", detail: "Comfortable residences for couples and young families." },
      { name: "Three bedroom", detail: "Family-focused layouts with generous everyday space." },
    ],
  },
  {
    slug: "ovid-gellan-gurra",
    name: "Ovid Gellan Gurra",
    location: "Addis Ababa, Ethiopia",
    units: "60,000",
    status: "Future urban district",
    completion: "Masterplan",
    image: "https://ovid-realestates.com/wp-content/uploads/2024/04/OGGC-CLR_RND-1-1.jpg",
    video: "https://ovid-realestates.com/wp-content/uploads/2024/05/GG-Intro-Vide-.mp4",
    gallery: [
      "https://ovid-realestates.com/wp-content/uploads/2024/04/OGGC-STANDARD-VR02-12-1024x576.jpg",
      "https://ovid-realestates.com/wp-content/uploads/2024/04/Delux_G8-1-1024x576.jpg",
      "https://ovid-realestates.com/wp-content/uploads/2024/04/PREMIUM-EXTERIOR-2-1024x576.jpg",
      "https://ovid-realestates.com/wp-content/uploads/2024/04/TOWN-HOUSE_OP01-5-1024x576.jpg",
    ],
    summary: "A visionary and inclusive urban ecosystem where 60,000 homes, greenways and essential services come together to make sustainable city living attainable.",
    narrative: [
      "Ovid Gellan Gurra brings homes, landscape and essential services into a future-focused urban ecosystem designed around inclusion and daily connection.",
      "Central greenways link neighbourhood parks, markets and sport facilities, while preserved riverbeds and slopes help the new district grow in harmony with its landscape.",
    ],
    stats: [
      { label: "Homes", value: "60,000" },
      { label: "Standard", value: "4,860" },
      { label: "Deluxe", value: "640" },
      { label: "Premium", value: "600" },
    ],
    features: ["Central greenways", "Neighbourhood parks", "Pedestrian pathways", "Sports facilities", "Market areas", "Natural landscaping", "Integrated healthcare", "Education & services"],
    amenities: ["Fitness centres", "Swimming pools", "Shopping", "Community events", "Sports tracks", "Public art"],
    homeTypes: [
      { name: "Standard apartment", detail: "G+12 buildings · 1–3 bedrooms · 41.82–91.17 m²." },
      { name: "Deluxe apartment", detail: "G+8 buildings · 1–3 bedrooms · 64.58–142.24 m²." },
      { name: "Premium apartment", detail: "G+25 buildings · 2–3 bedrooms · 160.41–180.67 m²." },
      { name: "Town house", detail: "Private low-rise living within the connected district." },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
