// Header, mobile drawer and footer links. Cars come first; the rest of the shop sits under "More".

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { links?: NavLink[] };

export const MAIN_NAV: NavItem[] = [
  {
    label: "Cars for Sale",
    href: "/cars-for-sale/",
    links: [
      { label: "All used cars", href: "/cars-for-sale/" },
      { label: "Used sedans", href: "/cars-for-sale/?body=Sedan" },
      { label: "Used SUVs", href: "/cars-for-sale/?body=SUV" },
      { label: "Used trucks", href: "/cars-for-sale/?body=Truck" },
      { label: "Cars under $10,000", href: "/cars-for-sale/?max=10000" },
    ],
  },
  { label: "Sell My Car", href: "/sell-my-car/" },
  { label: "Research", href: "/research/" },
  { label: "Financing", href: "/financing/" },
  {
    label: "More Vehicles",
    href: "/shop/",
    links: [
      { label: "Golf carts", href: "/shop-all/" },
      { label: "Electric bikes", href: "/shop/electric-bikes/" },
      { label: "Dirt bikes", href: "/shop/dirt-bikes/" },
      { label: "Banshees", href: "/shop/banshees/" },
      { label: "ATVs & UTVs", href: "/shop/atvs-utvs/" },
      { label: "Mini bikes & go-karts", href: "/shop/mini-bikes-go-karts/" },
      { label: "Scooters", href: "/shop/scooters/" },
      { label: "Car parts", href: "/shop/car-parts/" },
      { label: "All categories", href: "/shop/" },
    ],
  },
];

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Search Cars", href: "/cars-for-sale/" },
      { label: "Sell Your Car", href: "/sell-my-car/" },
      { label: "Car Advice", href: "/research/" },
      { label: "Financing", href: "/financing/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us/" },
      { label: "Contact Us", href: "/contact-us/" },
      { label: "Blog", href: "/blog/" },
      { label: "Book a Visit", href: "/request-appointment/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help", href: "/help/" },
      { label: "Returns and Refunds", href: "/returns-and-refunds/" },
      { label: "Product Registration", href: "/product-registration/" },
      { label: "All Categories", href: "/shop/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Use", href: "/terms-of-use/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
    ],
  },
  {
    title: "Quick Searches",
    links: [
      { label: "Used Cars for Sale", href: "/cars-for-sale/" },
      { label: "Used Trucks", href: "/cars-for-sale/?body=Truck" },
      { label: "Cars Under $10,000", href: "/cars-for-sale/?max=10000" },
      { label: "Golf Carts", href: "/shop-all/" },
    ],
  },
];
