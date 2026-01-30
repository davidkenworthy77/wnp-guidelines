export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  {
    label: "Welcome",
    href: "/welcome",
    children: [
      { label: "The Evolution", href: "/welcome/evolution" },
      { label: "Brand Story", href: "/welcome/brand-story" },
      { label: "Platform Hierarchy", href: "/welcome/platform-hierarchy" },
    ],
  },
  {
    label: "What We Do",
    href: "/what-we-do",
    children: [
      { label: "Brand Attributes", href: "/what-we-do/brand-attributes" },
    ],
  },
  {
    label: "Who We Do It For",
    href: "/who-we-do-it-for",
    children: [
      { label: "Our Best Guest", href: "/who-we-do-it-for/our-best-guest" },
    ],
  },
  {
    label: "How We Do It",
    href: "/how-we-do-it",
    children: [
      { label: "Personality & Values", href: "/how-we-do-it/personality-values" },
      { label: "Brand Positioning", href: "/how-we-do-it/positioning" },
    ],
  },
  {
    label: "Why We Do It",
    href: "/why-we-do-it",
    children: [
      { label: "Brand Promise", href: "/why-we-do-it/promise" },
      { label: "Brand Purpose", href: "/why-we-do-it/purpose" },
      { label: "Brand Essence", href: "/why-we-do-it/essence" },
    ],
  },
  {
    label: "Creative Expression",
    href: "/creative-expression",
    children: [
      { label: "Color Palette", href: "/creative-expression/colors" },
      { label: "Typography", href: "/creative-expression/typography" },
      { label: "Logo System", href: "/creative-expression/logos" },
      { label: "Brand Language", href: "/creative-expression/brand-language" },
      { label: "Photo & Video Direction", href: "/creative-expression/photo-video" },
      { label: "Graphic Treatments", href: "/creative-expression/graphic-treatments" },
      { label: "Creative Samples", href: "/creative-expression/creative-samples" },
    ],
  },
  {
    label: "Downloads",
    href: "/downloads",
  },
];

export interface Color {
  name: string;
  hex: string;
  rgb: string;
  cmyk: string;
  pantone?: string;
  category: 'primary' | 'secondary';
  variant?: 'light' | 'default' | 'dark';
  tailwind: string;
}

export const colors: Color[] = [
  // Primary Colors
  {
    name: "Sandstone",
    hex: "#F4F2E4",
    rgb: "244, 242, 228",
    cmyk: "3, 2, 10, 0",
    category: "primary",
    tailwind: "sandstone",
  },
  {
    name: "Midnight",
    hex: "#1A1D21",
    rgb: "26, 29, 33",
    cmyk: "75, 67, 58, 76",
    category: "primary",
    tailwind: "midnight",
  },
  // Spring Blue
  {
    name: "Spring Blue Light",
    hex: "#CDE6F7",
    rgb: "205, 230, 247",
    cmyk: "20, 4, 2, 0",
    category: "secondary",
    variant: "light",
    tailwind: "spring-blue-light",
  },
  {
    name: "Spring Blue",
    hex: "#9DBEE1",
    rgb: "157, 190, 225",
    cmyk: "36, 16, 4, 0",
    category: "secondary",
    variant: "default",
    tailwind: "spring-blue",
  },
  {
    name: "Spring Blue Dark",
    hex: "#08648A",
    rgb: "8, 100, 138",
    cmyk: "88, 50, 27, 8",
    category: "secondary",
    variant: "dark",
    tailwind: "spring-blue-dark",
  },
  // Amethyst
  {
    name: "Amethyst Light",
    hex: "#CD9BC3",
    rgb: "205, 155, 195",
    cmyk: "17, 48, 5, 0",
    category: "secondary",
    variant: "light",
    tailwind: "amethyst-light",
  },
  {
    name: "Amethyst",
    hex: "#AF72A0",
    rgb: "175, 114, 160",
    cmyk: "30, 60, 13, 1",
    category: "secondary",
    variant: "default",
    tailwind: "amethyst",
  },
  {
    name: "Amethyst Dark",
    hex: "#42263F",
    rgb: "66, 38, 63",
    cmyk: "63, 82, 42, 48",
    category: "secondary",
    variant: "dark",
    tailwind: "amethyst-dark",
  },
  // Yucca
  {
    name: "Yucca Light",
    hex: "#E3E5A4",
    rgb: "227, 229, 164",
    cmyk: "13, 3, 45, 0",
    category: "secondary",
    variant: "light",
    tailwind: "yucca-light",
  },
  {
    name: "Yucca",
    hex: "#C5CF42",
    rgb: "197, 207, 66",
    cmyk: "30, 6, 94, 0",
    category: "secondary",
    variant: "default",
    tailwind: "yucca",
  },
  {
    name: "Yucca Dark",
    hex: "#989B37",
    rgb: "152, 155, 55",
    cmyk: "43, 27, 96, 7",
    category: "secondary",
    variant: "dark",
    tailwind: "yucca-dark",
  },
  // Ochre
  {
    name: "Ochre Light",
    hex: "#FCCEB7",
    rgb: "252, 206, 183",
    cmyk: "0, 22, 26, 0",
    category: "secondary",
    variant: "light",
    tailwind: "ochre-light",
  },
  {
    name: "Ochre",
    hex: "#E16E2B",
    rgb: "225, 110, 43",
    cmyk: "5, 67, 95, 0",
    category: "secondary",
    variant: "default",
    tailwind: "ochre",
  },
  {
    name: "Ochre Dark",
    hex: "#AD5326",
    rgb: "173, 83, 38",
    cmyk: "20, 74, 100, 10",
    category: "secondary",
    variant: "dark",
    tailwind: "ochre-dark",
  },
];

export interface Logo {
  name: string;
  filename: string;
  category: 'primary' | 'icon' | 'subbrand';
  variant?: 'color' | 'white';
}

export const logos: Logo[] = [
  // Primary Logos
  { name: "Primary Horizontal", filename: "wnp-primary-horizontal-black.png", category: "primary", variant: "color" },
  { name: "Primary Horizontal", filename: "wnp-primary-horizontal-white.png", category: "primary", variant: "white" },
  { name: "Stacked", filename: "wnp-stacked-black.png", category: "primary", variant: "color" },
  { name: "Stacked", filename: "wnp-stacked-white.png", category: "primary", variant: "white" },
  // Sub-brands
  { name: "Your American West", filename: "your-american-west.png", category: "subbrand", variant: "color" },
  { name: "Hubbell Trading Post", filename: "hubbell-trading-post.png", category: "subbrand", variant: "color" },
  { name: "Park Protector", filename: "park-protector.png", category: "subbrand", variant: "color" },
  { name: "Junior Ranger", filename: "junior-ranger.png", category: "subbrand", variant: "color" },
  { name: "TerraSync", filename: "terrasync.png", category: "subbrand", variant: "color" },
  { name: "National Parks Store", filename: "national-parks-store.png", category: "subbrand", variant: "color" },
];
