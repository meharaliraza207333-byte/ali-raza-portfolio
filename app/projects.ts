export const github = "https://github.com/meharaliraza207333-byte";
export const linkedin = "https://www.linkedin.com/in/ali-raza-25a255457/";
export const whatsapp = "https://wa.me/923281132589";
export const email = "meharaliraza207333@gmail.com";
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const cv = basePath + "/Assets/cv/Ali_Raza_CV_Links_Updated.pdf";

export const categories = ["All", "WordPress", "Shopify", "PHP", "Next.js & React", "Apps & Games"] as const;
export type Category = typeof categories[number];
export type Project = {
  name: string;
  category: Exclude<Category, "All">;
  type: string;
  image: string;
  href: string;
  description: string;
};

export const projects: Project[] = [
  {
    name: "Expecive Drive",
    category: "PHP",
    type: "Vehicle history",
    image: "expecive",
    href: "https://expecivedrive.com/",
    description: "Buyers can compare report packages, enter a vehicle or hull number and get a history report by email.",
  },
  {
    name: "PackagingHype",
    category: "Next.js & React",
    type: "Packaging catalog",
    image: "hype",
    href: "https://packaginghype.com/",
    description: "Brands can explore boxes by shape, material or industry and request a quote for a custom design.",
  },
  {
    name: "TaxiClaim UK",
    category: "WordPress",
    type: "Accident management",
    image: "taxi",
    href: "https://taxiclaimuk.co.uk/",
    description: "A London driver can start a claim, arrange recovery or ask for a replacement vehicle from the same page.",
  },
  {
    name: "Western Wear",
    category: "Shopify",
    type: "Fashion store",
    image: "western",
    href: "https://westernwearfg.com/",
    description: "A Shopify storefront for Fine Garments in Lahore, with seasonal knitwear collections, size options and delivery across Pakistan.",
  },
  {
    name: "UmrahZone",
    category: "Next.js & React",
    type: "Guides & publishing",
    image: "umrah",
    href: "https://umrahzone.com/",
    description: "A reading experience that brings pilgrimage guides, Quran selections and everyday duas together in one library.",
  },
  {
    name: "Word Connect",
    category: "Apps & Games",
    type: "Android puzzle",
    image: "word",
    href: "https://play.google.com/store/apps/details?id=com.wordgame.wordconnect.puzzle",
    description: "Players swipe between letters to uncover hidden words and complete a puzzle in short rounds.",
  },
  {
    name: "The Cone Sleeve",
    category: "PHP",
    type: "Custom packaging",
    image: "sleeve",
    href: "https://theconesleeve.com/",
    description: "Ice cream shops can explore custom sleeves and cups, then request pricing for their own packaging.",
  },
  {
    name: "TrueClearCheck",
    category: "PHP",
    type: "Vehicle lookup",
    image: "trueclear",
    href: "https://trueclearcheck.com/",
    description: "Buyers can look up a vehicle by VIN or license plate before choosing a history report.",
  },
  {
    name: "UK Security College",
    category: "WordPress",
    type: "Training & education",
    image: "college",
    href: "https://www.uksecuritycollege.co.uk/",
    description: "A course directory for security professionals to compare SIA training options by role and location across the UK.",
  },
  {
    name: "PDF Reader",
    category: "Apps & Games",
    type: "Android utility",
    image: "pdf",
    href: "https://play.google.com/store/apps/details?id=com.connect.pdfreader",
    description: "An Android document viewer with grid and list layouts for organizing files and a dark mode for reading at night.",
  },
  {
    name: "Motocertify",
    category: "PHP",
    type: "Car inspections",
    image: "moto",
    href: "https://motocertify.com/",
    description: "A guide to pre-purchase inspections that helps car buyers compare services and order a report.",
  },
];

export const earlierWork = [
  {
    name: "Myka Perez",
    category: "Frontend",
    type: "Marketing portfolio",
    href: "https://marketing-site-theta-azure.vercel.app/",
    description: "A Next.js portfolio that pairs email campaigns and social content with a direct way to book a project.",
  },
  {
    name: "Ecommerce Store",
    category: "Frontend",
    type: "Online retail",
    href: "https://ecommrence-site.vercel.app/",
    description: "A responsive storefront for everyday essentials, with category browsing, product search and a shopping bag.",
  },
  {
    name: "True Breathe",
    category: "WordPress",
    type: "Home services",
    href: "https://truebreatheductservices.com/",
    description: "A WordPress booking site for duct, chimney and vent cleaning, with a service request form on the homepage.",
  },
  {
    name: "Healthcare Management",
    category: "Full stack",
    type: "PHP · Laravel · MySQL",
    href: github + "/Covid19-MS",
    description: "A dashboard for hospital staff to manage patient records, filter COVID-19 tests and track results.",
  },
];
