export interface SoftwareProduct {
  id: string;
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  tag?: string;
}

export const headerData = {
  logoLight: "/neos-logo.svg",
  logoDark: "/neos-dark_logo.svg",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "SkyBook", href: "/skybook" },
    { label: "Accessories", href: "/accessories" },
    { label: "Software", href: "/software" },
    { label: "News & Events", href: "/news-events" },
    { label: "Career", href: "/career" },
    { label: "About us", href: "/about" },
  ],
  supportButton: {
    label: "Support",
    href: "/support",
  },
  softwareProducts: [
    {
      id: "mabi",
      title: "MABI POS & ERP Platform",
      category: "Retail & Hospitality",
      description: "Complete cloud-based Point of Sale, inventory control, real-time analytics, and multi-outlet management.",
      imageSrc: "/MABI Dashboard.webp",
      tag: "Flagship",
    },
    {
      id: "mabi-mobile",
      title: "MABI Mobile Terminal",
      category: "Hardware & POS",
      description: "Portable handheld solution for order taking, table side billing, and integrated payment processing.",
      imageSrc: "/mabi mobile.webp",
    },
    {
      id: "hr-platform",
      title: "Neos HR & Payroll System",
      category: "Enterprise Software",
      description: "Automated attendance tracking, salary processing, leave management, and employee self-service portal.",
      imageSrc: "/support-laptop.png",
    },
    {
      id: "v-card",
      title: "Neos V-Card Digital Identity",
      category: "Digital Solutions",
      description: "Smart NFC digital business card solution for seamless contact sharing and modern networking.",
      imageSrc: "/sky_laptop.webp",
    },
    {
      id: "custom-solutions",
      title: "Custom Enterprise Software",
      category: "Bespoke Engineering",
      description: "Tailored software development engineered specifically for your enterprise workflow and integration needs.",
      imageSrc: "/support-illustration.png",
      tag: "Custom",
    },
  ] as SoftwareProduct[],
  socialLinks: [
    { name: "Facebook", url: "https://www.facebook.com/neoscoderltd", icon: "facebook" },
    { name: "Instagram", url: "https://www.instagram.com/neoscoder.limited?igsi=MTJkcjZqYnJsbDQ1Zw==", icon: "instagram" },
    { name: "LinkedIn", url: "https://www.linkedin.com/company/neoscoder", icon: "linkedin" },
    { name: "YouTube", url: "https://www.youtube.com/@Neoscoder", icon: "youtube" },
  ],
};
