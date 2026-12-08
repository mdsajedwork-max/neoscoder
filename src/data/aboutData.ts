export interface AboutData {
  hero: {
    title: string;
    description: string;
    image: string;
  };
  joinSection: {
    title: string;
    description: string;
    video?: string;
    images: {
      left: string;   // join-team-2.webp (landscape)
      right: string;  // join-team.webp (portrait)
    };
  };
  akijSection: {
    logo: string;     // akij.png
    building: string; // building.webp
    description: string;
    socials: {
      facebook: string;
      instagram: string;
      linkedin: string;
      youtube: string;
    };
  };
  thankYouSection: {
    title: string;
    description: string;
    logo: string;     // neos-logo.svg
  };
  footer: {
    importantLinks: Array<{ name: string; url: string }>;
    socialLinks: Array<{ name: string; icon: string; url: string }>;
    copyright: string;
  };
}

export const aboutData: AboutData = {
  hero: {
    title: "ABOUT US",
    description: "At NeosCoder, we believe technology should do more than support businesses, it should transform them. As a forward-thinking technology and digital solutions company, NeosCoder delivers scalable software, intelligent systems, and enterprise-grade IT services that help organizations adapt, innovate, and lead in a rapidly evolving digital world.",
    image: "/about-hero.webp"
  },
  joinSection: {
    title: "JOIN OUR TEAM AND BUILD THE FUTURE TOGETHER",
    description: "Great technology starts with great people. We bring together curious minds, diverse perspectives, and a shared drive to solve meaningful problems. Here, you’ll have the opportunity to learn, contribute, and work on solutions that shape how businesses and people engage with technology. ",
    video: "/neos_building.mp4",
    images: {
      left: "/about-2.webp",
      right: "/join-team.webp"
    }
  },
  akijSection: {
    logo: "/akij.png",
    building: "/building.webp",
    description: "As the technology arm of Akij Venture Group, NeosCoder contributes to the digital wellbeing of Bangladesh by developing accessible, practical, and scalable technology solutions that address real-world needs. From enabling businesses to operate more efficiently to creating digital tools that simplify everyday experiences, our work is focused on building a more connected, capable, and digitally empowered society, while extending these capabilities beyond Bangladesh.",
    socials: {
      facebook: "https://www.facebook.com/neoscoderltd",
      instagram: "https://www.instagram.com/neoscoder.limited?igsi=MTJkcjZqYnJsbDQ1Zw==",
      linkedin: "https://www.linkedin.com/company/neoscoder",
      youtube: "https://www.youtube.com/@Neoscoder"
    }
  },
  thankYouSection: {
    title: "THANK YOU",
    description: "We appreciate your interest in NeosCoder and the time you’ve taken to explore our work. We look forward to creating meaningful connections and building what comes next.",
    logo: "/neos-dark_logo.svg"
  },
  footer: {
    importantLinks: [
      { name: "MABI", url: "/software/mabi" },
      { name: "NEOS HRIS", url: "/software/hris" },
      { name: "NEOS vCard", url: "/software/v-card" },
      { name: "HajjEasy", url: "/software/hajjeasy" },
      { name: "Payflow", url: "/software/payflow" },
      { name: "DAWAII", url: "/software/dawaii" }
    ],
    socialLinks: [
      { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/neoscoderltd" },
      { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/neoscoder.limited?igsi=MTJkcjZqYnJsbDQ1Zw==" },
      { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/company/neoscoder" },
      { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/@Neoscoder" }
    ],
    copyright: "All rights reserved by Neoscoder Ltd."
  }
};
