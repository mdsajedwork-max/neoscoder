export interface AccessoryProduct {
  id?: string;
  title: string;
  model?: string;
  category?: string;
  description: string;
  image: string;
  bgImage: string;
  price?: string;
  tag?: string;
  specs?: { label: string; value: string }[];
}

export const accessoriesData = {
  nkeys: {
    id: "nck-401-ultra",
    title: "NKEYS (NCK-401 Ultra)",
    model: "NCK-401 Ultra",
    price: "৳ 950",
    description:
      "Wireless keyboard featuring precision scissors key-cap design, multi-language layout support, low power consumption indicator, and long-lasting 400mAh battery.",
    image: "/keyboard.webp",
    bgImage: "/bg-keyboard.png",
    category: "Keyboards & Keypads",
    specs: [
      { label: "Model", value: "NCK-401 Ultra" },
      { label: "Series", value: "NKeys" },
      { label: "Sale Price", value: "৳ 950" },
      { label: "Key Switch Type", value: "Scissors Key-Cap Design" },
      { label: "Connectivity", value: "2.4G Wireless Technology" },
      { label: "Language Support", value: "Supports All Language Layout Versions" },
      { label: "Power Management", value: "Low Power Consumption with LED Indicator" },
      { label: "Battery", value: "400 mAh Rechargeable Li-Polymer" },
      { label: "Compatibility", value: "Tablet PC & Laptop (Windows / macOS / Android / iOS)" },
    ],
  },
  pulse: {
    id: "ncmw-301-ultra",
    title: "PULSE (NCMW-301 Ultra)",
    model: "NCMW-301 Ultra",
    price: "৳ 510",
    description:
      "Wireless Optical Mouse featuring high-speed scroll wheel, dual-mode 2.4G & Bluetooth connection with Nano receiver, up to 10m range, and 800-4000 DPI adjustable tracking.",
    image: "/mouse.png",
    bgImage: "/Product%20Pictures/Mouse.png",
    category: "Mice & Input Devices",
    specs: [
      { label: "Model", value: "NCMW-301 Ultra" },
      { label: "Series", value: "Pulse" },
      { label: "Sale Price", value: "৳ 510" },
      { label: "Dimensions (W*H*D)", value: "118.6 * 77.8 * 48.6 mm" },
      { label: "Weight", value: "99.1g ± 5g" },
      { label: "Connectivity", value: "2.4G Wireless & Bluetooth Technology with Nano Receiver" },
      { label: "Operation Distance", value: "Up to 10 Meters" },
      { label: "DPI Resolution", value: "Newest Optical Technology with 800 - 4000 DPI" },
      { label: "Switch Lifespan", value: "More than 3 Million Clicks" },
      { label: "Battery", value: "Li-Polymer 300 mAh" },
      { label: "OS Compatibility", value: "Windows 98/2K/NT/ME/XP/Vista/7/8/10/11, Linux, Mac OS 10.0+" },
    ],
  },
  nwave: {
    id: "nch-101-ultra",
    title: "NWAVE (NCH-101 Ultra)",
    model: "NCH-101 Ultra",
    price: "৳ 950",
    description:
      "High-fidelity studio headphone with dynamic drivers, active noise cancellation, passive noise isolation, and memory foam ear cushions.",
    image: "/headphone.png",
    bgImage: "/Product%20Pictures/Headphone%2001.png",
    category: "Audio",
    specs: [
      { label: "Model", value: "NCH-101 Ultra" },
      { label: "Series", value: "NWave" },
      { label: "Sale Price", value: "৳ 950" },
      { label: "Audio Technology", value: "Active Noise Cancellation with Hi-Fi Stereo Sound" },
      { label: "Connectivity", value: "Bluetooth 5.3 & 3.5mm Wired Mode" },
      { label: "Battery Life", value: "Up to 40 Hours Continuous Playback" },
    ],
  },
  search: {
    title: "SEARCH ACCESSORIES",
    description:
      "Discover SkyBook Accessories! Enhance productivity with keyboards, mice, hubs, and displays.",
    bgImage: "/bg-search.png",
  },
  products: [
    {
      id: "ncmw-301-ultra",
      title: "Pulse Wireless Mouse (NCMW-301 Ultra)",
      model: "NCMW-301 Ultra",
      category: "Mice & Input Devices",
      price: "৳ 510",
      description:
        "Wireless Optical Mouse featuring high-speed scroll wheel, dual-mode 2.4G & Bluetooth connection with Nano receiver, up to 10m range, and 800-4000 DPI adjustable tracking.",
      image: "/Transparent/Mouse.png",
      bgImage: "/Product%20Pictures/Mouse.png",
      specs: [
        { label: "Model", value: "NCMW-301 Ultra" },
        { label: "Series", value: "Pulse" },
        { label: "Sale Price", value: "৳ 510" },
        { label: "Dimensions (W*H*D)", value: "118.6 * 77.8 * 48.6 mm" },
        { label: "Weight", value: "99.1g ± 5g" },
        { label: "Connectivity", value: "2.4G Wireless & Bluetooth Technology with Nano Receiver" },
        { label: "Operation Distance", value: "Up to 10 Meters" },
        { label: "DPI Resolution", value: "Newest Optical Technology with 800 - 4000 DPI" },
        { label: "Switch Lifespan", value: "More than 3 Million Clicks" },
        { label: "Battery", value: "Li-Polymer 300 mAh" },
        { label: "OS Compatibility", value: "Windows 98/2K/NT/ME/XP/Vista/7/8/10/11, Linux, Mac OS 10.0+" },
      ],
    },
    {
      id: "ncmp-201-ultra",
      title: "SlidePad Mouse Pad (NCMP-201 Ultra)",
      model: "NCMP-201 Ultra",
      category: "Accessories",
      price: "৳ 600",
      description:
        "Durable, ultra-smooth micro-textured SlidePad mousepad designed for precision optical and laser tracking with non-slip rubber base.",
      image: "/Transparent/Mouse%20Pad.png",
      bgImage: "/Product%20Pictures/Mouse%20Pad.png",
      specs: [
        { label: "Model", value: "NCMP-201 Ultra" },
        { label: "Series", value: "SlidePad" },
        { label: "Sale Price", value: "৳ 600" },
        { label: "Material", value: "Micro-Textured Cloth & Natural Rubber Base" },
        { label: "Compatibility", value: "Laser & Optical Mice" },
        { label: "Base", value: "Anti-Slip Rubber Grip" },
      ],
    },
    {
      id: "nch-101-ultra",
      title: "NWave Headphone (NCH-101 Ultra)",
      model: "NCH-101 Ultra",
      category: "Audio",
      price: "৳ 950",
      description:
        "High-fidelity studio headphone with dynamic drivers, active noise cancellation, passive noise isolation, and memory foam ear cushions.",
      image: "/Transparent/Headphone%2001.png",
      bgImage: "/Product%20Pictures/Headphone%2001.png",
      specs: [
        { label: "Model", value: "NCH-101 Ultra" },
        { label: "Series", value: "NWave" },
        { label: "Sale Price", value: "৳ 950" },
        { label: "Driver Size", value: "40mm Neodymium Dynamic Drivers" },
        { label: "Battery Life", value: "35 Hours Playback" },
        { label: "Charging", value: "USB-C Fast Charging (10 mins = 3 hrs)" },
      ],
    },
    {
      id: "nck-401-ultra",
      title: "NKeys Wireless Keyboard (NCK-401 Ultra)",
      model: "NCK-401 Ultra",
      category: "Keyboards & Keypads",
      price: "৳ 950",
      description:
        "Wireless full-size keyboard featuring precision scissors key-cap design, multi-language layout support, low power consumption indicator, and long-lasting 400mAh battery.",
      image: "/Transparent/Keyboard%2001.png",
      bgImage: "/Product%20Pictures/Keyboard%2001.png",
      specs: [
        { label: "Model", value: "NCK-401 Ultra" },
        { label: "Series", value: "NKeys" },
        { label: "Sale Price", value: "৳ 950" },
        { label: "Key Switch Type", value: "Scissors Key-Cap Design" },
        { label: "Connectivity", value: "2.4G Wireless Technology" },
        { label: "Language Support", value: "Supports All Language Layout Versions" },
        { label: "Power Management", value: "Low Power Consumption with LED Indicator" },
        { label: "Battery", value: "400 mAh Rechargeable Li-Polymer" },
        { label: "Compatibility", value: "Tablet PC & Laptop (Windows / macOS / Android / iOS)" },
      ],
    },
    {
      id: "ncls-601",
      title: "NRise Laptop Stand (NCLS-601)",
      model: "NCLS-601",
      category: "Accessories",
      price: "৳ 610",
      description:
        "Ergonomic adjustable NRise laptop stand crafted from anodized aluminum, raising your laptop or tablet to ideal viewing height with optimal ventilation.",
      image: "/Transparent/Monitor%20Stand.png",
      bgImage: "/Product%20Pictures/Monitor%20Stand.png",
      specs: [
        { label: "Model", value: "NCLS-601" },
        { label: "Series", value: "NRise" },
        { label: "Sale Price", value: "৳ 610" },
        { label: "Material", value: "Anodized Aluminum & Steel Base" },
        { label: "Weight Capacity", value: "Up to 15 kg" },
        { label: "Ergonomics", value: "Elevates Laptop for Healthier Posture" },
      ],
    },
    {
      id: "skybook-edge",
      title: "SkyBook Edge Laptop",
      model: "Skybook Edge",
      category: "Laptops",
      price: "৳ 85,000",
      description:
        "SkyBook Edge delivers peak performance and reliability for large datasets and creative tasks with pro-grade graphics and a precision display.",
      image: "/Transparent/Skybook%20Edge.png",
      bgImage: "/Product%20Pictures/Skybook%20Edge.png",
      specs: [
        { label: "Model", value: "Skybook Edge" },
        { label: "Series", value: "Skybook" },
        { label: "Sale Price", value: "৳ 85,000" },
        { label: "Processor", value: "14-Core Next-Gen Ultra CPU" },
        { label: "Display", value: '14.2-inch Liquid Retina XDR Display (120Hz)' },
        { label: "Memory & Storage", value: "32GB Unified RAM / 1TB NVMe SSD" },
      ],
    },
    {
      id: "neogrid-k104",
      title: "NeoGrid Wireless Keyboard (NeoGrid K104)",
      model: "NeoGrid K104",
      category: "Keyboards & Keypads",
      description:
        "Precision wireless keyboard featuring scissors key-cap design, low power indicator, full language layout support, and built-in 400mAh rechargeable battery.",
      image: "/Transparent/Upcoming-Product-Keyboard 1.png",
      bgImage: "/Product%20Pictures/Upcoming-Product-keyboard.jpg",
      specs: [
        { label: "Model Name", value: "NeoGrid K104" },
        { label: "Series", value: "NeoGrid / NeoRise" },
        { label: "Item Name", value: "Wireless Keyboard" },
        { label: "Key Switch Type", value: "Scissors Key-Cap Design" },
        { label: "Connectivity", value: "Wireless Technology" },
        { label: "Power Management", value: "Low Power Consumption with Low Power Indicator" },
        { label: "Language Support", value: "Support All Languages Version" },
        { label: "Compatibility", value: "Compatible with Tablet PC and Laptop" },
        { label: "Battery", value: "400 mAh" },
      ],
    },
    {
      id: "neoxkey-nm001",
      title: "NeoXkey Wireless Numpad (NeoXkey NM001)",
      model: "NeoXkey NM001",
      category: "Keyboards & Keypads",
      description:
        "Ergonomic wireless numeric keypad with scissors key-cap design, smart power indicator, low power consumption, and built-in 210mAh Li-polymer battery.",
      image: "/Transparent/Upcoming-Product-numpad 1.png",
      bgImage: "/Product%20Pictures/Numpad.png",
      specs: [
        { label: "Model Name", value: "NeoXkey NM001" },
        { label: "Series", value: "NeoXkey" },
        { label: "Item Name", value: "Wireless Numpad" },
        { label: "Key Switch Type", value: "Scissors Key-Cap Design" },
        { label: "Connectivity", value: "Wireless Technology" },
        { label: "Power Management", value: "Low Power Consumption with Power Indicator" },
        { label: "Battery", value: "Li-Polymer Battery 210 mAh" },
        { label: "Compatibility", value: "Tablet PC & Laptop (Windows / macOS / Android / iOS)" },
      ],
    },
    {
      id: "neoarc-wm401",
      title: "NeoArc Wireless Mouse (NeoArc WM401)",
      model: "NeoArc WM401",
      category: "Mice & Input Devices",
      description:
        "Wireless optical mouse featuring high-speed scroll wheel, 2.4G & Bluetooth dual connection with Nano receiver, up to 10m operation distance, and 800-4000 DPI adjustable tracking.",
      image: "/Transparent/Upcoming-Product-mouse 1.png",
      bgImage: "/Product%20Pictures/Upcoming-Product-Mouse-normal.jpg",
      specs: [
        { label: "Model Name", value: "NeoArc WM401" },
        { label: "Series", value: "NeoArc" },
        { label: "Item Name", value: "Wireless Optical Mouse" },
        { label: "Dimensions (W*H*D)", value: "118.6 * 77.8 * 48.6 mm" },
        { label: "Weight", value: "99.1g ± 5g" },
        { label: "Connectivity", value: "2.4G Wireless & Bluetooth Technology with Nano Receiver" },
        { label: "Operation Distance", value: "Up to 10 Meters" },
        { label: "Ergonomics", value: "Ergonomic Design, Comfortable Hand Touch" },
        { label: "Optical Technology", value: "800 - 4000 DPI Adjustable" },
        { label: "Power Management", value: "Lower Power Consumption" },
        { label: "Key Switch Life", value: "More than 3 Million Times" },
        { label: "Battery", value: "Li-Polymer 300 mAh" },
        { label: "OS Compatibility", value: "Win 98/2K/NT/ME/XP/Vista/7/8/10/11, Linux, Mac OS 10.0+" },
      ],
    },
    {
      id: "neoflex-wm402",
      title: "NeoFlex Ergonomic Vertical Wireless Mouse (NeoFlex WM402)",
      model: "NeoFlex WM402",
      category: "Mice & Input Devices",
      description:
        "Ergonomic vertical wireless optical mouse engineered for natural hand touch and wrist strain relief. Equipped with 2.4G + Bluetooth dual connection, Nano receiver, and adjustable 800-4000 DPI.",
      image: "/Transparent/Upcoming-Product-organomic-mouse1.png",
      bgImage: "/Product%20Pictures/Upcoming-Product-mouse-argonomic.jpg",
      specs: [
        { label: "Model Name", value: "NeoFlex WM402" },
        { label: "Series", value: "NeoFlex" },
        { label: "Item Name", value: "Wireless Optical Mouse (Vertical)" },
        { label: "Dimensions (W*H*D)", value: "107.86 * 75.62 * 72.28 mm" },
        { label: "Ergonomic Design", value: "Vertical Contour for Comfortable Hand Touch & Wrist Relief" },
        { label: "Connectivity", value: "2.4G + BT Wireless Technology with Nano Receiver" },
        { label: "Operation Distance", value: "Up to 10 Meters" },
        { label: "Optical Technology", value: "Adjustable 800 - 4000 DPI" },
        { label: "Power Management", value: "Lower Power Consumption" },
        { label: "Battery", value: "300 mAh" },
        { label: "OS Compatibility", value: "Win XP/Vista/7/8/10/11, Linux, Mac OS 10.0+" },
      ],
    },
    {
      id: "neoduo-mm702",
      title: "NeoDuo Mouse & Charging Mousepad Combo (NeoDuo MM702)",
      model: "NeoDuo MM702",
      category: "Combos & Bundles",
      description:
        "Integrated combo consisting of a 6D Wireless Optical Mouse (800-1600 DPI with extra forward/backward keys) and a 10W Wireless Induction Charging Mousepad.",
      image: "/Transparent/Upcoming-Product-combo1.png",
      bgImage: "/Product%20Pictures/Mouse%20and%20mousepad%20combo.png",
      specs: [
        { label: "Model Name", value: "NeoDuo MM702" },
        { label: "Series", value: "NeoDuo" },
        { label: "Mouse Features", value: "6D Wireless Optical Mouse, 800-1600 DPI, 3M+ Click Switch Life" },
        { label: "Mouse Battery", value: "300 mAh" },
        { label: "Mousepad Type", value: "10W Wireless Induction Charging Pad (30 * 22 * 0.65 cm)" },
        { label: "Wireless Charger Input", value: "9V / 2A (Power: 10W Max, Type-C Port)" },
      ],
    },
    {
      id: "neobeat-wh301",
      title: "NeoBeat Wired Headset (NeoBeat WH301)",
      model: "NeoBeat WH301",
      category: "Audio",
      description:
        "High-fidelity stereo wired headset with noise-isolating microphone, ultra-soft memory foam ear cushions, and high-clarity sound driver.",
      image: "/Transparent/Headphone%2001.png",
      bgImage: "/Product%20Pictures/Headphone%2001.png",
      specs: [
        { label: "Model Name", value: "NeoBeat WH301" },
        { label: "Series", value: "NeoBeat" },
        { label: "Item Name", value: "Wired Headset" },
        { label: "Audio Technology", value: "Hi-Fi Stereo Sound with Noise Isolation Microphone" },
        { label: "Connectivity", value: "3.5mm Audio Jack / USB Wired Mode" },
        { label: "Cushion Material", value: "Ultra-Soft Protein Leather & Memory Foam" },
      ],
    },
    {
      id: "gt-9113h",
      title: "7-Port USB 3.0 Powered Hub (GT-9113H)",
      model: "GT-9113H",
      category: "Hubs & Adapters",
      description:
        "Premium aluminum alloy 7-port USB 3.0 Hub supporting 5Gbps high-speed transfer rates and dedicated USB-C 5V auxiliary power input for high-draw peripherals.",
      image: "/Transparent/USB%20HUB%2001.png",
      bgImage: "/Product%20Pictures/USB%20HUB%2001.png",
      specs: [
        { label: "Model", value: "GT-9113H" },
        { label: "Ports", value: "7 x USB 3.0 (5Gbps) + 1 x USB-C 5V Auxiliary Power Input" },
        { label: "Transfer Speed", value: "5 Gbps High-Speed Transmission" },
        { label: "Cable Length", value: "1.2 Meters" },
        { label: "Housing Material", value: "Aluminum Alloy Chassis" },
        { label: "Product Size", value: "129 * 24.7 * 16 mm" },
        { label: "Features", value: "Plug & Play, Hot Swap, Universal USB Device Support" },
      ],
    },
    {
      id: "g-tp030",
      title: "Multi-Function Stand & Dock (G-TP030)",
      model: "G-TP030",
      category: "Hubs & Stands",
      description:
        "Heavy-duty aluminum laptop standing feet & docking station featuring Dual 4K@60Hz HDMI outputs, 100W PD charging, 1000Mbps Gigabit Ethernet, and SD/MicroSD readers. Compatible with laptops and Nintendo Switch 2.",
      image: "/Transparent/USB%20HUB%2002.png",
      bgImage: "/Product%20Pictures/USB%20HUB%2002.png",
      specs: [
        { label: "Model", value: "G-TP030" },
        { label: "Display Outputs", value: "2 x HDMI Ports (4K @ 60Hz)" },
        { label: "Power Delivery", value: "1 x USB-C PD 100W Charging Port" },
        { label: "Ethernet", value: "1 x RJ45 Gigabit Ethernet (1000Mbps)" },
        { label: "USB Expansion", value: "1 x USB-C 3.2 Gen 1 (5Gbps), 2 x USB-A 3.2 Gen 1 (5Gbps), 1 x USB-A 2.0" },
        { label: "Card Readers", value: "1 x SD Slot + 1 x Micro SD Slot (USB 2.0)" },
        { label: "Device Compatibility", value: "Laptops, Tablet PCs, Nintendo Switch 2" },
        { label: "Material & Size", value: "ABS + Aluminum Chassis (269 * 60 * 29.45 mm, 20cm Cable)" },
      ],
    },
    {
      id: "g-tp132b",
      title: "USB-C Multiport Docking Hub (G-TP132B)",
      model: "G-TP132B",
      category: "Hubs & Adapters",
      description:
        "Compact metal housing USB-C dock featuring 100W PD Pass-Through, 4K@60Hz HDMI output, USB 3.2 Gen 1 data ports, and SD/TF card reader. Compatible with laptops and Nintendo Switch 2.",
      image: "/Transparent/USB%20HUB%2003.png",
      bgImage: "/Product%20Pictures/USB%20HUB%2003.png",
      specs: [
        { label: "Model", value: "G-TP132B" },
        { label: "Power Delivery", value: "1 x USB-C PD 100W Charging Port" },
        { label: "Video Output", value: "HDMI 2.0 (4K @ 60Hz)" },
        { label: "USB Data Ports", value: "1 x USB-C 3.2 Gen 1 + 2 x USB-A 3.2 Gen 1 (5Gbps)" },
        { label: "Card Reader", value: "SD / TF Card Reader (USB 2.0, 480Mbps)" },
        { label: "Device Compatibility", value: "Laptops, PC, Nintendo Switch 2" },
        { label: "Dimensions", value: "135 * 34 * 12.5 mm (15cm Integrated Cable)" },
        { label: "Housing Material", value: "Metal Chassis" },
      ],
    },
    {
      id: "pos-terminal",
      title: "POS Terminal",
      category: "Enterprise Hardware",
      description:
        "A reliable point-of-sale terminal built for fast, high-volume everyday transaction processing.",
      image: "/Transparent/POS.png",
      bgImage: "/Product%20Pictures/POS.png",
      specs: [
        { label: "Display", value: "15.6-inch Full HD Capacitive Touchscreen" },
        { label: "Processor", value: "Quad-Core Enterprise ARM Processor" },
        { label: "Connectivity", value: "Dual-Band Wi-Fi, Ethernet, USB 3.0, Cash Drawer Port" },
      ],
    },
    {
      id: "mobile-pos",
      title: "Mobile POS Terminal",
      category: "Enterprise Hardware",
      description:
        "A portable point-of-sale handheld device with integrated receipt printer and card reader for flexible checkout.",
      image: "/Transparent/Mobile%20Pos.png",
      bgImage: "/Product%20Pictures/Mobile%20Pos.png",
      specs: [
        { label: "Display", value: "5.5-inch HD Touch Display" },
        { label: "Printer", value: "Built-in 58mm High-Speed Thermal Receipt Printer" },
        { label: "Connectivity", value: "4G LTE, Wi-Fi, Bluetooth, NFC" },
      ],
    },
    {
      id: "n1413s5sc",
      title: "SkyBook Edge Plus (N1413S5SC)",
      model: "N1413S5SC",
      category: "Laptops",
      description:
        "14-inch IPS 2.2K (2240x1400) laptop powered by Intel® Core™ i5-13500H (3.5GHz - 4.7GHz), 16GB DDR4 3200MHz RAM, 512GB PCIe M.2 SSD, WiFi 6 AX210, Fingerprint security, and 65W PD Type-C charging.",
      image: "/Transparent/Skybook%20Edge%20Plus_.png",
      bgImage: "/Product%20Pictures/Skybook%20Edge%20Plus_.png",
      specs: [
        { label: "Product Model", value: "N1413S5SC" },
        { label: "Form Factor", value: "14\" Notebook (Metal A-Cover, Plastic B/C/D)" },
        { label: "Display", value: '14" 16:10 2240*1400 IPS Screen' },
        { label: "CPU", value: "Intel® Core™ i5-13500H (3.5GHz ~ 4.7GHz, 25-28W)" },
        { label: "GPU", value: "Intel 13th Gen RaptorLake-H" },
        { label: "RAM (Memory)", value: "16GB DDR4 3200MHz (2x SODIMM Slots)" },
        { label: "ROM (Storage)", value: "512GB M.2 2280 PCIe 3.0 SSD (M.2 Dual Slot Expandable)" },
        { label: "Battery", value: "11.4V / 5100 mAh Lithium-ion Polymer" },
        { label: "Camera", value: "2.1 MP Front Facing (1920*1080P FHD)" },
        { label: "Audio & Speaker", value: "Built-in 4Ω/2W Dual Speakers + Built-in Mic" },
        { label: "Wireless Connectivity", value: "WiFi 6 (Intel AX210) + Bluetooth 5.2" },
        { label: "I/O Ports", value: "2x Full Function Type-C, 3x USB 3.2, 1x HDMI 1.4b (4K@30Hz), 1x SD3.0 Card Slot, 3.5mm Headphone Jack" },
        { label: "Keyboard & Security", value: "Backlit Keyboard with Fingerprint Sensor" },
        { label: "Operating System", value: "Windows 11 Pro (English)" },
        { label: "Power Adapter", value: "TYPE-C PD 65W Standard Charger" },
      ],
    },
  ],
};

function normalizeId(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function findAccessoryProduct(rawId: string): AccessoryProduct | null {
  const targetId = normalizeId(rawId || "");

  const topItems: AccessoryProduct[] = [
    { ...accessoriesData.nkeys, id: accessoriesData.nkeys.id || "nkeys" },
    { ...accessoriesData.pulse, id: accessoriesData.pulse.id || "pulse" },
    { ...accessoriesData.nwave, id: accessoriesData.nwave.id || "nwave" },
  ];

  const foundTop = topItems.find(
    (item) =>
      (item.id && normalizeId(item.id) === targetId) ||
      normalizeId(item.title).includes(targetId) ||
      targetId.includes(normalizeId(item.id || ""))
  );

  const foundProduct = accessoriesData.products.find(
    (p) =>
      (p.id && normalizeId(p.id) === targetId) ||
      (p.model && normalizeId(p.model) === targetId) ||
      normalizeId(p.title).includes(targetId) ||
      targetId.includes(normalizeId(p.model || p.id || p.title))
  );

  return foundTop || foundProduct || null;
}
