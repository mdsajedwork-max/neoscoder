export type NewsEventType = "news" | "event";
export type NewsBrand = "AFBL" | "AVL";

export interface NewsEventItem {
  slug: string;
  type: NewsEventType;
  brand?: NewsBrand; // company tag from the source page (many source posts have none)
  featured?: boolean; // shown in the News & Events hero (newest = lead, next 3 = side list)
  title: string;
  date: string; // ISO yyyy-mm-dd
  location?: string; // events only
  excerpt: string;
  image: string;
  body: string[];
}

// Static content (no backend), taken from https://www.akijventure.com/NewsAndMedia (pages 1-4).
// Images are served from the NeosCoder CMS storage. Edit this list to change the News & Events page.
const CMS = "https://neoscms.blob.core.windows.net/media/";

export const newsEventsData = {
  hero: {
    title: "News & Events", // page h1 (screen readers/search; visually the menu shows it)
  },
  items: [
    {
      slug: "clemon-test-debut",
      featured: true,
      type: "news",
      brand: "AFBL",
      title: "Clemon Academy Student Test Debut in BD National Cricket Team",
      date: "2025-05-22",
      excerpt:
        "In the ongoing test series between Bangladesh and Sri Lanka, another Clemon Cricket Academy student, Nahid Rana, makes his debut for the Bangladesh National Cricket Team.",
      image: CMS + "1724234777389_Picture001.jpg",
      body: [
        "In the ongoing test series between Bangladesh and Sri Lanka, another Clemon Cricket Academy student, Nahid Rana, makes his debut for the Bangladesh National Cricket Team following Nazmul Hossain Shanto (Captain), Shoriful Islam, Mahmudul Hasan Joy, and Shamim Patwary.",
        "Nahid Rana hails from Clemon Rajshahi Cricket Academy. Best wishes from the Clemon Family!",
      ],
    },
    {
      slug: "overseas-export",
      type: "event",
      brand: "AVL",
      title: "Products Launching Overseas & Dealer Conference",
      date: "2024-05-07",
      location: "South Bengal & Tripura, India",
      excerpt:
        "To bring impetus to business, AFBL Export Department organized dealer conferences, crossed the domestic border & participated fair in UAE.",
      image: CMS + "1724234690845_Dealer_Conference_South_Bengal-03.03.2024.jpeg",
      body: [
        "To bring impetus to business, AFBL Export Department organized dealer conferences on March 03 and 07-2024 in India at South Bengal and Tripura subsequently. Mr. Md Rezaul Karim, General Manager, was present as the chief guest at those conferences. As well as the company’s Sr. Manger Humayun Kabir Khan, Md Shahinur Islam County Manager India, Sulove Kumar Saha Sr. Sales Development Manager, Jagonnath Kumar Saha Area Sales Manager, Md Nuruzzaman Asst. Manager, also participated. Importer-Mr. Arihant Jain, South Bengal & Mr. Kamal Islam, Tripura were hosts of those conferences.",
        "Crossing the domestic border, we have launched our food & beverage items in France & the UK. We have participated in the Gulfood Fair 2024. We received a good response from buyers at the Gulf Food Fair, a food fair held in Dubai, the commercial capital of the United Arab Emirates. The program was held at the International Trade Centre in Dubai. The five-day fair showcased a wide variety of food & beverage products.",
      ],
    },
    {
      slug: "frutika-tactical",
      featured: true,
      type: "news",
      brand: "AFBL",
      title: "Frutika Tactical Campaign Launching",
      date: "2024-04-15",
      excerpt:
        "Frutika: The Smart Solution of Fruits! The tactical campaign that was launched in February continued to this month too before Ramadan.",
      image: CMS + "1724234232819_Fruitka_Tactical_Campaign_(1).jpeg",
      body: [
        "The aim of this campaign is to establish an extended version of the payoff line ‘Fruits Manei Frutika’.",
        "In our daily life, sometimes it becomes too difficult to have fruits since peeling and cutting the fruits are time consuming. To solve this issue, Frutika is the best alternative of fruits, as it contains natural fruit pulp in it. On that day, Frutika Tactical Campaign went on air in most of the TV channels and Frutika was present digitally both in facebook and reach media.",
      ],
    },
    {
      slug: "speed-ramadan-congratulations",
      featured: true,
      type: "news",
      brand: "AFBL",
      title: "Welcoming Ramadan, Speed Greeted its Social Media Audience!",
      date: "2024-04-04",
      excerpt:
        "বছর ঘুরে ফিরে এলো পবিত্র রমজান। বরকতময় এই রমজানে সংযমের প্রত্যয়ে আমাদের জীবন পরিপূর্ণ হোক শান্তি, সৌহার্দ্য ও শুদ্ধতায়। রমজানুল মুবারক!",
      image: CMS + "1724234404792_ramjan.jpg",
      body: [
        "Speed Congratulated Bangladesh Cricket Team over its Social Media Post! শ্রীলঙ্কার বিপক্ষে টি-২০ সিরিজের আজকের ম্যাচে টিম বাংলাদেশ পেলো হেব্বি জয়! স্পিড-এর পক্ষ থেকে বাংলাদেশ ক্রিকেট দলকে অভিনন্দন।",
        "দুর্দান্ত ম্যাচের শেষে জয় আনলো বাংলার দামাল ছেলেরা। বাংলার বাঘেদের জানাই অভিনন্দন! লঙ্কানদের বিপক্ষে দারুণ পারফরম্যান্সে সিরিজ জিতলো বাংলাদেশ। অভিনন্দন বাংলাদেশ ক্রিকেট দল।",
      ],
    },
    {
      slug: "frutika-tvc-joint-business",
      type: "news",
      brand: "AFBL",
      title: "Frutika Ramadan TVC Campaign & Joint Business Program",
      date: "2024-04-04",
      excerpt: "During the holy month of Ramadan, Frutika launched a TVC.",
      image: CMS + "1724234577792_Frutika_Ramadan_TVC_(1).png",
      body: [
        "Frutika executed a joint business program with some well-known restaurants at Dhaka City during the month of Ramadan to increase the TOMA of the brand among the food lovers.",
        "During the holy month of Ramadan, Frutika launched a TVC which was fully focused on Ramadan at most of the renowned TV channels in Bangladesh.",
      ],
    },
    {
      slug: "dca-champion-by-clemon",
      type: "event",
      brand: "AFBL",
      title: "Bangabondhu DCA Champion Trophy 2024 powered by Clemon",
      date: "2024-03-07",
      location: "Dagonbhuiya, Feni",
      excerpt: "Clemon Sports organized the Bangabondhu DCA Champion Trophy 2024, powered by Clemon.",
      image: CMS + "1724234088421_picture13.jpg",
      body: [
        "Clemon Sports organized the Bangabondhu DCA Champion Trophy 2024, powered by Clemon, at Dagonbhuiya, Feni.",
        "Khaled M. Pilot, the COO and Local Mayor, graced the opening ceremony of this event. Clemon proudly sponsored the tournament.",
      ],
    },
    {
      slug: "speed-cat-tvc",
      type: "news",
      brand: "AFBL",
      title: "Speed’ launched a highly anticipated thematic TV Commercial!",
      date: "2024-02-01",
      excerpt:
        "Our beloved brand ‘Speed’ has launched its highly anticipated thematic TV commercial! We have been airing the TVC over 32 channels.",
      image: CMS + "1724233967500_2._Our_beloved_brand_launches_TVC_i.jpg",
      body: [
        "Our beloved brand ‘Speed’ has launched its highly anticipated thematic TV commercial! We have been airing the TVC over 32 channels. The thematic TVC reflects our brand's values and personality in a way that will undoubtedly resonate with our customers.",
        "Apart from this, in Facebook this TVC touched 4.2 million impressions by 7 days and 11.9 million impressions till date. We received more than 95% positive feedback from this TVC.",
      ],
    },
    {
      slug: "aafi-tvc-tv",
      type: "news",
      brand: "AVL",
      title: "Aafi Mango Ramadan TVC & TV Program",
      date: "2024-01-10",
      excerpt:
        "On this holy occasion of Ramadan, Aafi Mango is on-airing its Ramadan TVC at the prominent TV channels & two branded programs are on-air.",
      image: CMS + "1724221180225_Aafi_Mango_Ramadan_TVC.png",
      body: [
        "On this holy occasion of Ramadan, Aafi Mango is on-airing its Ramadan TVC at the prominent TV channels. And at the same time, the OVC version of it is also boosted in facebook and youtube. This is mainly focused on family emotions during Ramadan and got a huge response of 3 million views till date.",
        "In this holy month of Ramadan, two branded programs are on-airing named Musafir and Sawal Jawab at Nagorik TV and Ekushey TV respectively. It would help to spread the Islamic knowledges towards our consumers and increase the TOMA and awareness of the brand at the same time.",
      ],
    },
    // --- Pages 2-4 of https://www.akijventure.com/NewsAndMedia (imported 2026-11-25) ---
    // Only the first carries a brand tag on the source site; all-caps titles converted to title case.
    {
      slug: "akij-venture-journey",
      type: "news",
      brand: "AVL",
      title: "Journey of Faith: Chairman Sk Shamim Uddin Leads Akij Venture's Employees on a Sacred Umrah Pilgrimage",
      date: "2024-05-28",
      excerpt:
        "In the spirit of fostering recognition and gratitude, the Honorable Chairman of Akij Venture Limited, Sk Shamim Uddin, has personally accompanied 21 employees in three batches to Makkah this Ramadan.",
      image: CMS + "1724234883467_Batch_3_(1).jpg",
      body: [
        "In the spirit of fostering recognition and gratitude, the Honorable Chairman of Akij Venture Limited, Sk Shamim Uddin, has personally accompanied 21 employees in three batches to Makkah this Ramadan.",
        "May this act of collective faith and devotion bring abundant blessings to our company and its employees, guiding us toward greater unity, success, and fulfillment in both this life and the hereafter.",
      ],
    },
    {
      slug: "mojo-launch-australia",
      type: "news",
      title: "Mojo Launch in Australia",
      date: "2024-06-02",
      excerpt: "Mojo is now available in Australia! It is a great milestone for Mojo to penetrate the Australian market.",
      image: CMS + "1751271352879_1726141345691_Mojo_Australia.jpeg",
      body: [
        "Mojo is now available in Australia! It is a great milestone for Mojo to penetrate the Australian market. Even, we are getting continuous demand from several markets.",
      ],
    },
    {
      slug: "farm-fresh-thematic-campaign",
      type: "news",
      title: "Farm Fresh Thematic Campaign Launching",
      date: "2024-06-06",
      excerpt:
        "Farm Fresh has launched an extensive thematic campaign to promote its Pasteurized milk category, featuring a new TVC and comprehensive branding activities.",
      image: CMS + "1751271748310_1726141778760_Thematic_Launching_1.jpeg",
      body: [
        "Farm Fresh has recently launched an extensive thematic campaign to promote its Pasteurized milk category with the theme \"ভালো দুধ মানেই ফার্ম ফ্রেশ\", featuring a new television commercial (TVC) and comprehensive branding activities.",
        "The primary objective of this campaign was to elevate brand awareness and drive sales of Farm Fresh products. By utilizing a combination of traditional and digital marketing strategies, Farm Fresh aims to connect with consumers on multiple levels, ensuring that the message of quality and freshness resonates widely.",
      ],
    },
    {
      slug: "farm-fresh",
      type: "news",
      title: "Flavored Milk Distribution Among Students",
      date: "2024-06-12",
      excerpt: "Farm Fresh Flavored milk and caps were distributed to students involved in traffic control all over Dhaka.",
      image: CMS + "1751271860308_1726142102541_Picture4.jpg",
      body: [
        "Farm Fresh Flavored milk and caps were distributed to students involved in traffic control all over Dhaka. Students have also shown their gratitude towards Farm Fresh for supporting them. Farm Fresh is committed to nurturing the blossoming future of Bangladesh.",
      ],
    },
    {
      slug: "flood-donation",
      type: "news",
      title: "Donation for Flood Affected People",
      date: "2024-06-26",
      excerpt:
        "In response to the devastating impact of flooding, Farm Fresh has provided essential products (Milk Powder) to those in need.",
      image: CMS + "1751271912054_1726142243232_Picture5.jpg",
      body: [
        "In response to the devastating impact of flooding, which has disrupted lives and livelihoods, Farm Fresh has provided essential products (Milk Powder) to those in need. This effort not only helps alleviate immediate food shortages but also underscores our dedication to the well-being of our local communities.",
        "We distributed items in TSC (Teacher-Student Center), University of Dhaka to support those impacted by the floods and contribute to the rebuilding of their lives. We encourage all employees to engage in community support initiatives as we navigate this difficult period together.",
      ],
    },
    {
      slug: "campaign-tvc",
      type: "news",
      title: "Campaign Highlights: TVC and Print Advertising",
      date: "2024-07-15",
      excerpt:
        "This multichannel approach aims to reach a broad audience, particularly targeting mothers who are the primary decision-makers in purchasing milk products for their families.",
      image: CMS + "1751272104767_1726143180177_Picture3.jpg",
      body: [
        "This multichannel approach aims to reach a broad audience, particularly targeting mothers who are the primary decisionmakers in purchasing milk products for their families.",
        "Digital Communication: Farm Fresh is actively engaging with consumers through digital channels, including Facebook, YouTube, and the Google Display Network. This multi-platform approach allows the brand to reach a wider audience and interact with consumers in real time.",
      ],
    },
    {
      slug: "mojo-prothom-alo-anondo-mela-2024",
      type: "event",
      title: "Mojo Experienced Tremendous Engagement at the \"Prothom Alo - Anondo Mela 2024\" Community Festival",
      date: "2024-12-31",
      location: "Uttara Sector-12 Park, Dhaka",
      excerpt:
        "As the official Beverage Partner, Mojo delighted attendees with engaging games and activities, including a captivating 360-degree video booth.",
      image: CMS + "1751272476310_1741487010056_mojo1.jpg",
      body: [
        "On November 29th, Daily Prothom Alo hosted the much-anticipated Prothom Alo Anondo Mela 2024 at the Welfare Society, Uttara Sector-12 Park, Dhaka. This vibrant community-focused event welcomed over 5,000 families for a day of fun and festivities.",
        "As the official Beverage Partner, Mojo delighted attendees with engaging games and activities, including a captivating 360-degree video booth. Such initiatives not only elevate brand experiences but also create lasting connections with consumers, making the event a memorable success.",
      ],
    },
    {
      slug: "clemon-festival-event",
      type: "news",
      title: "Clemon Major Festivals and Sports Events",
      date: "2024-11-21",
      excerpt:
        "Clemon was the official beverage partner at sports events and festivals across NSU, Jahangirnagar University, Chittagong and Mymensingh.",
      image: CMS + "1751274841213_JU_Fin_Fest_1.webp",
      body: [
        "On November 2024, Clemon was proudly presented as the official beverage partner at various sports events and festivals across renowned institutions like North South University (NSU), Jahangirnagar University (JU), and events in Chittagong and Mymensingh. Through these partnerships, Clemon energized participants and attendees, adding a refreshing touch to the celebrations.",
        "Clemon School Cricket has been organized in Chattogram Division this month. The campaign has been done at 40 schools involving Comilla, Chadpur, Feni, Noakhali, Laxmipur, Chattogram and Sylhet.",
        "Brand Clemon was the title sponsor of SPCG Night Season 5 at Jatiya Kabi Kazi Nazrul Islam University, Mymensingh. Total 8 teams participated in the tournament and engaged with around 1000 people.",
        "Brand Clemon was the beverage partner of NSU Pharma Fest 2024. It was a two days event including sales fair and cultural programs. There were engagement of around 3000 people.",
      ],
    },
    {
      slug: "clemon-school-cricket",
      type: "news",
      title: "Clemon School Cricket Play and Win Program",
      date: "2025-03-10",
      excerpt:
        "We did the program at Teknaf, Cox’s Bazar, Chottogram, Feni, Nowakhali, Luxmipur, Chandpur & Cumilla district. Students love this program and play this game spontaneously.",
      image: CMS + "1751274799713_465740833_8582761561776915_4716586587952214035_n.webp",
      body: [
        "We did the program at Teknaf, Cox’s Bazar, Chottogram, Feni, Nowakhali, Luxmipur, Chandpur & Cumilla district. Students love this program and play this game spontaneously. Total 23,000 student was direct connected with this program.",
        "The main purpose of this program is to promote Clemon Brand through sports activity, to involve school students with cricket, to give school students, teachers and guardians the taste of Chilled Clemon, and to spread the sports activity of Clemon Sports.",
      ],
    },
    {
      slug: "office-manner",
      type: "news",
      title: "Attitude, Office Etiquette, and Personality Development",
      date: "2024-11-02",
      excerpt:
        "Having a positive attitude means being optimistic about situations, interactions, and yourself. Business etiquette helps team members maintain the company's image and respect each other.",
      image: CMS + "1751274747571_Akij_College_of_Home_Economics_of_Food_and_Nutrition_Department_(3).webp",
      body: [
        "Having a positive attitude means being optimistic about situations, interactions, and yourself. People with a positive attitude are confident and see the best in difficult situations. Business etiquette is a form of behavior that team members are expected to follow to maintain the company's image and respect each other. Although business culture has become more casual, it is still important to practice common courtesy.",
        "Personality development is the process of how a person's characteristics, behavior, and thinking develop over time. The program was highly participatory and engaging, providing many benefits to the participants in achieving the organization's common goals. This learning culture of AFBL will bring the best results for our organization, In Sha Allah.",
      ],
    },
    {
      slug: "speed-briefcase3.0",
      type: "news",
      title: "Speed Presents Briefcase 3.0",
      date: "2024-11-28",
      excerpt:
        "A 2-month case competition program where customers trialed Speed Green Apple, Speed Ginger and Wild Brew across 4 sessions.",
      image: CMS + "1751274700750_Briefcase_3.0.webp",
      body: [
        "There we trialed a great number of Speed Green Apple, Speed Ginger and Wild Brew! During the case sessions, we received amazing words from Customers that the tastes of our SQCG, SQCA & WBCPe330 are unique and rememberable. Furthermore, it’s a 2-month long program with 4 sessions and we are here for all sessions with trialing and promotion as well.",
        "Apart from this, they did a business case session for us along with an OVC session where 60+ more teams made 60 OVC focusing our Speed Green Apple and Ginger! In the Grand Finale of East West University Business Club case competition we handed over the Prize among top Winners, and we were able to trial about 800 products in 3 days with profoundly positive feedback from customers.",
      ],
    },
    {
      slug: "mojo-best-beverage-2024",
      type: "news",
      title: "Mojo Crowned Best Brand Award 2024: Bangladesh’s #1 Beverage Brand!",
      date: "2024-12-20",
      excerpt:
        "This milestone is a celebration of Bangladesh’s vibrant youth and their trust in us. Mojo has outperformed both national and multinational competitors.",
      image: CMS + "1751274639984_WhatsApp_Image_2024-12-29_at_9.20.03_AM.webp",
      body: [
        "This milestone is a celebration of Bangladesh’s vibrant youth and their trust in us. Mojo has outperformed both national and multinational competitors, reaffirming its position as the most loved beverage brand in the country.",
        "To all our amazing supporters—thank you for making Mojo a symbol of energy, spirit, and pride for Bangladesh. This Victory is for Bangladesh, This Victory is for the Youth!",
      ],
    },
    {
      slug: "turbo-friendship-10k-run",
      type: "event",
      title: "Turbo Electrolyte Drink Partner of Dhanmondi Friendship 10K Run",
      date: "2024-12-07",
      location: "Dhanmondi, Dhaka",
      excerpt: "On 07 December, 2024 TURBO was the electrolyte drink partner of Dhanmondi Friendship 10K Run.",
      image: CMS + "1751274573277_1._Turbo_2.webp",
      body: ["On 07 December, 2024 TURBO was the electrolyte drink partner of Dhanmondi Friendship 10K Run."],
    },
    {
      slug: "speed-brac-winter",
      type: "event",
      title: "Speed Associated BRAC University Winter Fest",
      date: "2024-12-24",
      location: "BRAC University, Dhaka",
      excerpt:
        "During 22nd–24th December, Speed aired its TVC multiple times on the concert main LED screen among about 10,000 audience members.",
      image: CMS + "1751274529166_IMG-20241224-WA0490.webp",
      body: [
        "During, 22nd-24th December, the Fest including Grand Finale, we on aired our TVC multiple times on the concert main LED screen among about 10000 audience.",
        "We got a nice response from Discount Coupon Campaign, 150 persons redeemed on spot. Got approx. 1358 pcs SQCG, SQCA, WBC330, WBCAp trial opportunity throughout sales by 3 days. Received a huge positive word of mouth regarding the taste of Wild Brew and Speed Green Apple, Ginger. In addition, we sold 420 pcs MQP, 180 CQP and 400 Pcs Spa drinking water throughout corporate sales.",
      ],
    },
    {
      slug: "speed-grand-magical-night",
      type: "event",
      title: "Speed Presents the Grand Magical Night 2.0",
      date: "2024-12-22",
      excerpt: "Speed made a trial experience among a full, houseful audience of approximately 25,000.",
      image: CMS + "1751271223917_PW-4076.webp",
      body: [
        "SPEED made trial experience among full packed houseful audience approx. 25000.",
        "It enormously trialed Speed Green Apple, Speed Ginger, Speed CAN, Wild Brew, Wild Brew Peach & Apple along with Spa Drinking Water, Mojo & Clemon, Clemon Mojito, with remarkable sales achieved. Our TVCs aired through a 4-sided LED branded exclusive Speed stall and on the concert main screen, and beverages were catered to the crowds through 7 stalls across the VVIP, VIP and General zones.",
      ],
    },
    {
      slug: "tsm-trainee-program",
      type: "news",
      title: "Trainee TSM Development Program",
      date: "2024-12-08",
      excerpt:
        "We hope that the TSMs will apply their newfound skills and insights to deliver excellent results in their upcoming roles.",
      image: CMS + "1751274139953_3._TSM_Development_Program.webp",
      body: [
        "The first phase, from December 8th to 12th, included 5 days of classroom training at the AFBL factory inaugurated by the Head of HR; featuring sessions led by the T&D team, Head of Sales, MABI, Sales Admin, RTM, Cooler, and Factory Management, under the direction of the Director of Operations. The training was interactive, incorporating team-building activities like football, volleyball, and cricket.",
        "From December 15th to 19th, the TSMs participated in a market visit with Sales Officers, followed by experience sharing, a learning summary presentation, and an evaluation. The program emphasized practical learning and engagement, with top performers recognized through awards.",
      ],
    },
    {
      slug: "farm-fresh-para-utshob",
      type: "event",
      title: "Farm Fresh at Para Utshob: A Celebration of Community and Creativity",
      date: "2025-01-05",
      excerpt:
        "With engaging activities designed for kids, our presence became a lively space of fun and creativity, perfectly reflecting our brand’s family-oriented spirit.",
      image: CMS + "1751274106901_WhatsApp_Image_2025-01-23_at_11.08.08_AM_(1).webp",
      body: [
        "With engaging activities designed for kids, our presence became a lively space of fun and creativity, perfectly reflecting our brand’s family-oriented spirit.",
        "The event offered a wonderful opportunity to connect with parents and children, strengthening Farm Fresh’s image as a health and nutrition focused brand that values meaningful experiences. We’re grateful to the organizers and attendees for making the day so memorable and look forward to more moments that celebrate community and togetherness.",
      ],
    },
    {
      slug: "clemon-zero-launch",
      type: "event",
      title: "Clemon Zero Launch",
      date: "2025-01-15",
      location: "Hotel Renaissance, Gulshan, Dhaka",
      excerpt:
        "At the Clemon Presents Active Pulse 10K marathon expo, the brand introduced its newest product.",
      image: CMS + "1751273927219_Clemon_Zero_Launching.webp",
      body: [
        "On the event of Clemon Presents Active Pulse 10K marathon expo at Hotel Renaissance, Gulshan, Dhaka the brand has introduced its newest product. Honorable Director Operations Sir, AFBL & Other higher officials were present in the launching program.",
      ],
    },
    {
      slug: "clemon-bpl-tournament",
      type: "event",
      title: "Clemon BPL Cricket Tournament 2024-25",
      date: "2025-01-20",
      excerpt: "A total of 12 teams from different districts participated in this 30-day tournament, with Clemon as title sponsor.",
      image: CMS + "1751273881730_471800149_1100329224890745_7922670566821308195_n.webp",
      body: [
        "Total 12 team from different district have participated in this tournament. Tournament duration was 30 days. Clemon Is the Title sponsor of this tournament and 5” Clemon logo was present on players jersey.",
      ],
    },
    {
      slug: "bbma",
      type: "news",
      title: "Bangladesh Beverage Manufacturers Association (BBMA) Registration: A Milestone Achievement",
      date: "2025-01-15",
      excerpt:
        "This significant achievement resolves a longstanding goal, pending for nearly 8–10 years, and highlights the dedication of the Regulatory Affairs Department.",
      image: CMS + "1751273840226_25.webp",
      body: [
        "This significant achievement resolves a longstanding goal, pending for nearly 8–10 years, and highlights the unwavering dedication and efforts of the Regulatory Affairs Department.",
        "Our organization played a vital role in this milestone, which is expected to drive further growth and development in the beverage industry. This success exemplifies our commitment to excellence and establishes a robust foundation for our future endeavors.",
        "Congratulations to all involved in making this vision reality!",
      ],
    },
  ] as NewsEventItem[],
};

export function findNewsEvent(slug: string): NewsEventItem | undefined {
  return newsEventsData.items.find((i) => i.slug === slug);
}

export function sortedByDate(): NewsEventItem[] {
  return [...newsEventsData.items].sort((a, b) => b.date.localeCompare(a.date));
}

// newer = next more recent item, older = next older item (by date, across all items)
export function getNeighbours(slug: string): { newer?: NewsEventItem; older?: NewsEventItem } {
  const all = sortedByDate();
  const i = all.findIndex((x) => x.slug === slug);
  if (i < 0) return {};
  return { newer: all[i - 1], older: all[i + 1] };
}

// Same brand first, then same type, then newest; never the item itself.
export function getRelated(slug: string, n = 3): NewsEventItem[] {
  const self = findNewsEvent(slug);
  if (!self) return [];
  const score = (x: NewsEventItem) => (self.brand && x.brand === self.brand ? 2 : 0) + (x.type === self.type ? 1 : 0);
  return sortedByDate()
    .filter((x) => x.slug !== slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, n);
}

export function formatNewsDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
