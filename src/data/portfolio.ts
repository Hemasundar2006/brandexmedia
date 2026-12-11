export interface HeroMetric {
  value: string;
  suffix: string;
  label: string;
}

export interface CorePillar {
  index: string;
  tag: string;
  title: string;
  description: string;
  serviceId: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  tag: string;
}

export interface CaseStudy {
  id: string;
  badge: string;
  client: string;
  title: string;
  description: string;
  category: "CREATORS" | "PRODUCTION" | "BRANDING";
  image: string;
  video?: string;
  hasInstagram?: boolean;
}

export interface Founder {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image?: string;
}

export const SERVICE_PILLARS = [
  "Digital Marketing",
  "Event Management",
  "Production Studio",
];

export const HERO_METRICS: HeroMetric[] = [
  { value: "3", suffix: "+", label: "Years Experience" },
  { value: "50", suffix: "+", label: "Campaigns Delivered" },
  { value: "50", suffix: "M+", label: "Organic Reach" },
  { value: "2.0", suffix: "M+", label: "Creator Milestone" },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    index: "01",
    tag: "Growth & ROI",
    title: "Digital Marketing",
    description:
      "Data-driven Meta & Google Ads execution, audience funnel optimization, and transparent ROI reporting.",
    serviceId: "Digital Marketing",
  },
  {
    index: "02",
    tag: "Live & Launches",
    title: "Event Management",
    description:
      "End-to-end brand launches, creator summits, stage production, and live event coverage.",
    serviceId: "Event Management",
  },
  {
    index: "03",
    tag: "Cinema Gear",
    title: "Production Studio",
    description:
      "Full-scale studio and location cinematography—lifestyle & model shoots, commercial ads, and color grading.",
    serviceId: "Production Studio",
  },
];

export const MORE_CAPABILITIES: CapabilityItem[] = [
  { index: "04", title: "Content Creation", tag: "Visual Craft" },
  { index: "05", title: "Social Media Marketing", tag: "Organic Scale" },
  { index: "06", title: "Branding & Identity", tag: "Brand Systems" },
  { index: "07", title: "Influencer Marketing", tag: "Creator Ops" },
  { index: "08", title: "Web Development", tag: "Next.js & SEO" },
  { index: "09", title: "Creator Campaigns", tag: "2.0M+ Reach" },
  {
    index: "10",
    title: "Music Video Production",
    tag: "Cinema Studio",
  },
  { index: "11", title: "Reels & Short-Form Video", tag: "50M+ Views" },
  { index: "12", title: "Performance Ads (Meta & Google)", tag: "Paid Media" },
];

export const INQUIRY_SERVICES = [
  "Digital Marketing",
  "Event Management",
  "Production Studio",
  "Content Creation",
  "Social Media Marketing",
  "Branding & Identity",
  "Influencer Marketing",
  "Web Development",
  "Reels & Short-Form Video",
  "Performance Ads (Meta & Google)",
];

export const TIME_SLOTS = [
  { time: "10:00 AM", tz: "IST" },
  { time: "11:30 AM", tz: "IST" },
  { time: "02:00 PM", tz: "IST" },
  { time: "04:00 PM", tz: "IST" },
  { time: "06:00 PM", tz: "IST" },
  { time: "07:30 PM", tz: "IST" },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "creator-milestone",
    badge: "2.0M+ Milestone",
    client: "BrandEx Media · Creator Growth",
    title: "2.0M+ Creator Milestone",
    description:
      "Mass regional reach and viral celebration milestone commanding millions of active engagements.",
    category: "CREATORS",
    image: "/images/creator-milestone.jpg",
    hasInstagram: true,
  },
  {
    id: "influencer-marketing",
    badge: "Influencer Campaign",
    client: "BrandEx Media · Creator Ops",
    title: "Influencer Marketing",
    description:
      "High-impact creator collaborations and viral reel production engineered to drive authentic reach and conversions.",
    category: "CREATORS",
    image: "/images/work-2.svg",
    video: "/videos/influencer-marketing.mp4",
    hasInstagram: true,
  },
  {
    id: "commercial-showreel",
    badge: "Cinema Showreel",
    client: "BrandEx Production Studio",
    title: "Commercial Film Showreel",
    description:
      "High-octane commercial cinematography, sound design, and narrative brand storytelling.",
    category: "PRODUCTION",
    image: "/images/shoot-3.svg",
    video: "/videos/commercial-showreel.mp4",
  },
  {
    id: "editorial-product-showcase",
    badge: "3.2M+ Organic Reach",
    client: "Luxury Consumer Brand",
    title: "Editorial Product Showcase",
    description:
      "Macro studio cinematography and precision directional lighting highlighting tactile physical luxury.",
    category: "PRODUCTION",
    image: "/images/editorial-product-showcase.webp",
  },
  {
    id: "premium-poster-visuals",
    badge: "+180% Engagement",
    client: "BrandEx Campaign Series",
    title: "Premium Poster & Brand Visuals",
    description:
      "High-contrast graphic architecture designed to command immediate attention and category authority.",
    category: "BRANDING",
    image: "/images/work-1.svg",
    video: "/videos/premium-poster-visuals.mp4",
  },
  {
    id: "nextjs-digital-experience",
    badge: "100 Performance",
    client: "BrandEx Web Engineering",
    title: "Next.js Digital Experience",
    description:
      "Sub-second load times, fluid micro-interactions, and conversion-optimized visual architecture.",
    category: "BRANDING",
    image: "/images/work-3.svg",
    video: "/videos/nextjs-digital-experience.mp4",
  },
];

export const FOUNDERS: Founder[] = [
  {
    name: "Pradeep Lenka",
    role: "Founder & Creative Director",
    specialty: "Brand Strategy & Growth Systems",
    image: "/images/pradeep-lenka.jpg",
    bio: "Fusing deep strategic marketing expertise with visual production to engineer high-performance brand ecosystems. Pradeep directs client brand architecture, positioning narratives, and multi-channel marketing campaigns across domestic and international markets.",
  },
  {
    name: "Mahesh Arjilli",
    role: "Founder & Director",
    specialty: "Cinematography & Creative Direction",
    image: "/images/mahesh-arjilli.jpg",
    bio: "Cinematic filmmaker translating complex concepts into memorable, authentic visual narratives. Mahesh oversees studio and on-location production, leading camera choreography, high-fashion model shoots, lighting design, and post-production color grading.",
  },
];

export interface ClientBrand {
  name: string;
  logo: string;
  surface: "dark" | "light";
}

export interface PricingPlan {
  id: string;
  tier: string;
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "growth-sprint",
    tier: "01 / Starter",
    name: "Growth & Reels Sprint",
    price: "₹25,000",
    cadence: "/ month",
    description:
      "Ideal for emerging D2C brands launching consistent short-form content and Meta ad testing.",
    features: [
      "12 High-Retention Reels / Shorts",
      "Meta & Google Ads Management",
      "Monthly Creative Strategy Deck",
      "Bi-weekly Performance Reporting",
    ],
  },
  {
    id: "studio-scale",
    tier: "02 / Most Popular",
    name: "Studio & Performance Scale",
    price: "₹55,000",
    cadence: "/ month",
    highlighted: true,
    description:
      "Full-stack production studio shoots paired with multi-channel paid acquisition for IND & USA.",
    features: [
      "Full Studio & Model Shoot Day",
      "24 Reels + Commercial Ad Cutdowns",
      "Full-Funnel Paid Social & Creator Ops",
      "Dedicated Creative Director",
    ],
  },
  {
    id: "enterprise-launch",
    tier: "03 / Custom",
    name: "Brand, Event & Web Flagship",
    price: "₹1,25,000+",
    cadence: "/ project",
    description:
      "End-to-end brand identity, live launch events, cinema production, and 3D Next.js web builds.",
    features: [
      "Complete Brand System & Lookbook",
      "Live Event & Launch Production",
      "Custom 3D Next.js Website",
      "Cross-Market IND & USA Rollout",
    ],
  },
];

export const CLIENT_BRANDS: ClientBrand[] = [
  { name: "The Juice Salon", logo: "/images/brands/the-juice-salon.jpg", surface: "dark" },
  { name: "AV", logo: "/images/brands/av.jpg", surface: "dark" },
  { name: "Charter Stays", logo: "/images/brands/charter-stays.png", surface: "light" },
  { name: "RV Interiors", logo: "/images/brands/rv-interiors.png", surface: "light" },
  { name: "Balaji Solar", logo: "/images/brands/balaji-solar.jpg", surface: "light" },
  { name: "Barrel House", logo: "/images/brands/barrel-house.png", surface: "light" },
  { name: "Chai Bisket", logo: "/images/brands/chai-bisket.jpg", surface: "dark" },
  { name: "Siree Gold", logo: "/images/brands/siree-gold.png", surface: "light" },
  { name: "Marlin Cay", logo: "/images/brands/marlin-cay.png", surface: "light" },
  { name: "Yoshika", logo: "/images/brands/yoshika.png", surface: "dark" },
  { name: "Authentic Chef Studio", logo: "/images/brands/authentic-chef-studio.jpg", surface: "light" },
];
