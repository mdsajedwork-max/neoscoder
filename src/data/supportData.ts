export interface DriverItem {
  id: string;
  name: string;
  date: string;
  category: string;
  downloadUrl?: string;
}

export interface SupportOverviewCardData {
  imageSrc: string;
  imageAlt: string;
  badgeText?: string;
  subtitle?: string;
  title: string;
  description: string;
  buttonText?: string;
  contactButtonText?: string;
}

export const supportData = {
  overview: {
    card1: {
      imageSrc: "/support-laptop.png",
      imageAlt: "SkyBook Ultra Drivers",
      badgeText: "Important!",
      title: "SkyBook Ultra and other hardware related drivers",
      description:
        "Ensure that your drivers are always up to date to maximize the performance and functionality of your device. Regular updates can enhance compatibility, fix bugs, and introduce new features, ultimately leading to a smoother and more efficient user experience.",
      buttonText: "Get Drivers",
    } as SupportOverviewCardData,
    card2: {
      imageSrc: "/support-illustration.png",
      imageAlt: "Get Support from Experts",
      subtitle: "Stuck or have a question?",
      title: "Get support form our experts",
      description:
        "Receive prompt assistance from our knowledgeable support team, dedicated to resolving your issues efficiently and effectively. Whether you have a technical question or need help navigating our software, we're here to ensure you get the solutions you need.",
      contactButtonText: "Contact us",
    } as SupportOverviewCardData,
  },
  reachOutView: {
    heading: "Reach out to us",
    description: "Have a question or need help? Fill out the form below and we'll get back to you as soon as possible.",
    whatsappText: "Whatsapp",
    whatsappLink: "https://wa.me/8801340975988",
    emailText: "Email us",
    emailAddress: "support@neoscoder.com",
    callText: "Call us",
    phoneNumber: "+880 1340-975988",
    formHeading: "Or submit a question",
    backButtonText: "Back to Support",
    options: [
      "Hardware / Driver issue",
      "Software inquiry",
      "General question",
      "Billing & Licensing",

    ],
  },
  driversView: {
    heading: "SkyBook Ultra and other hardware related drivers",
    description:
      "Ensure that your drivers are always up to date to maximize the performance and functionality of your device. Regular updates can enhance compatibility, fix bugs, and introduce new features, ultimately leading to a smoother and more efficient user experience.",
    searchPlaceholder: "Search for your device",
    imageSrc: "/support-laptop.png",
    imageAlt: "SkyBook Ultra Hardware Mockup",
    backButtonText: "Back to Support",
    noResultsText: 'No drivers matching "{query}" found.',
  },
  liveChat: {
    buttonText: "Live chat",
    connectingMessage: "Connecting to Live Chat...",
  },
  driversList: [
    { id: "1", name: "Windows driver", date: "1/1/2026", category: "OS" },
    { id: "2", name: "Advance keyboard driver", date: "6/20/2026", category: "Input" },
    { id: "3", name: "Gpu driver", date: "5/2/2026", category: "Display" },
    { id: "4", name: "Network adapter driver", date: "3/15/2026", category: "Network" },
    { id: "5", name: "Audio driver", date: "4/10/2026", category: "Audio" },
    { id: "6", name: "USB controller driver", date: "6/20/2026", category: "System" },
    { id: "7", name: "Bluetooth driver", date: "7/25/2026", category: "Network" },
    { id: "8", name: "Printer driver", date: "8/30/2026", category: "Peripherals" },
    { id: "9", name: "Chipset driver", date: "9/5/2026", category: "System" },
    { id: "10", name: "Monitor driver", date: "10/12/2026", category: "Display" },
    { id: "11", name: "Touchpad driver", date: "11/18/2026", category: "Input" },
  ] as DriverItem[],
};
