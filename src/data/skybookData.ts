export interface SkybookProductCard {
  id: string;
  name: string;
  price: string;
  isPopular?: boolean;
  imageSrc: string;
  tagline: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface SkybookLineupItem {
  id: string;
  name: string;
  category: string;
  imageSrc: string;
  description: string;
  linkUrl: string;
}

export const skybookData = {
  hero: {
    title: "SKY BOOK",
    proTitle: "Skybook Pro",
    proSubtitle: "Our most powerful laptop designed for heavy lifting, tailored to your unique style.",
    whyTitle: "Why SkyBook?",
    whyDescription:
      "SkyBook laptops make daily tasks smoother and faster. Each model offers powerful performance, long battery life, and a premium feel. Enjoy a reliable device that keeps up with your pace.",
    models: ["Skybook Ultra", "Skybook Edge", "Skybook Pro"],
  },
  ultraSection: {
    words: [
      "SkyBook", "Ultra", "delivers", "powerful", "performance", "in", "a", "sleek,", "refined", "design.",
      "Built", "with", "next-generation", "processing", "and", "all-day", "battery", "life,", "it", "gives",
      "you", "the", "freedom", "to", "create,", "work,", "and", "do", "more", "without", "limits.",
      "Its", "lightweight", "yet", "durable", "chassis", "stays", "cool,", "even", "when", "the", "work", "gets", "intense."
    ],
    edgeDescription:
      "SkyBook Edge brings together style, speed, and everyday performance. With a sleek design and energy-efficient architecture, it keeps work, creativity, and multitasking running smoothly, so you can move through every task with ease.",
    proDescription:
      "SkyBook Pro is built for work that demands more. From large datasets and complex workflows to high-end creative tasks, it delivers the performance and reliability professionals need. Prograde graphics and a precision display bring every detail to life with exceptional clarity and trueto-life color.",
  },
  cards: [
    {
      id: "ultra",
      name: "SkyBook Ultra",
      price: "৳ 85,000",
      isPopular: true,
      imageSrc: "/sky_laptop_card.png",
      tagline: "Ultra slim, ultra powerful.",
      description: "Crafted for creators and professionals needing portable power, 4K Retina OLED display, and 20h battery life.",
      specs: [
        { label: "Processor", value: "Intel Core i9 14th Gen" },
        { label: "RAM", value: "32GB DDR5" },
        { label: "Storage", value: "1TB NVMe SSD" },
        { label: "Display", value: '14" 4K OLED HDR' },
      ],
    },
    {
      id: "edge",
      name: "SkyBook Edge",
      price: "৳ 85,000",
      imageSrc: "/sky_laptop.webp",
      tagline: "Redefining style & speed.",
      description: "Designed for everyday multitasking, energy-efficient architecture, tactile keyboard, and ultra-thin chassis.",
      specs: [
        { label: "Processor", value: "Intel Core i7 14th Gen" },
        { label: "RAM", value: "16GB DDR5" },
        { label: "Storage", value: "512GB NVMe SSD" },
        { label: "Display", value: '15.6" FHD IPS 144Hz' },
      ],
    },
    {
      id: "pro",
      name: "SkyBook Pro",
      price: "৳ 85,000",
      imageSrc: "/sky_laptop_card_2.png",
      tagline: "Pro graphics, peak performance.",
      description: "Engineered for heavy datasets, 3D rendering, pro-grade color accuracy, and liquid cooling architecture.",
      specs: [
        { label: "Processor", value: "Intel Core i9 Ultra" },
        { label: "RAM", value: "64GB DDR5" },
        { label: "Storage", value: "2TB NVMe SSD" },
        { label: "Display", value: '16" 120Hz ProMotion' },
      ],
    },
  ] as SkybookProductCard[],
  lineupsHeading: "Check out our other lineups",
  lineups: [
    {
      id: "mabi-mobile",
      name: "MABI Mobile Terminal",
      category: "POS Hardware",
      imageSrc: "/mabi mobile.webp",
      description: "Portable handheld business POS terminal with integrated thermal printing and long battery life.",
      linkUrl: "/software",
    },
    {
      id: "skybook-edge",
      name: "SkyBook Edge 15",
      category: "Laptops",
      imageSrc: "/sky_laptop_card.png",
      description: "Ultra-thin laptop crafted for energy efficiency, portability, and seamless everyday performance.",
      linkUrl: "/accessories",
    },
    {
      id: "mabi-dashboard",
      name: "MABI Enterprise Station",
      category: "Workstations",
      imageSrc: "/MABI Dashboard.webp",
      description: "Dual-screen desktop POS terminal built for high-volume retail and hospitality environments.",
      linkUrl: "/software",
    },
  ] as SkybookLineupItem[],
};
