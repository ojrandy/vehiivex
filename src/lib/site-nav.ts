// Header mega menu, mobile drawer and footer links.

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { links?: NavLink[] };

/** One mega menu panel: link columns, photo tiles of `categories` and products from `featured`. */
export type Menu = NavLink & { columns: { title: string; links: NavLink[] }[]; categories: string[]; featured: string };

const VEHICLES = ["cars", "golf-carts", "electric-bikes", "dirt-bikes", "atvs-utvs", "banshees", "mini-bikes-go-karts", "scooters", "zero-turn-mowers", "walk-behind-mowers"];
const PARTS = ["car-parts", "golf-cart-parts", "powersports-parts", "mower-engines", "mower-parts"];

export const MENUS: Menu[] = [
  {
    label: "Cars",
    href: "/cars-for-sale/",
    columns: [
      {
        title: "Shop by style",
        links: [
          { label: "All used cars", href: "/cars-for-sale/" },
          { label: "Used sedans", href: "/cars-for-sale/?body=Sedan" },
          { label: "Used SUVs", href: "/cars-for-sale/?body=SUV" },
          { label: "Used trucks", href: "/cars-for-sale/?body=Truck" },
          { label: "Used vans", href: "/cars-for-sale/?body=Van" },
          { label: "Cars under $10,000", href: "/cars-for-sale/?max=10000" },
        ],
      },
      {
        title: "Own with confidence",
        links: [
          { label: "Sell my car", href: "/sell-my-car/" },
          { label: "Financing", href: "/financing/" },
          { label: "Research and advice", href: "/research/" },
        ],
      },
    ],
    categories: ["cars", "car-parts"],
    featured: "cars",
  },
  {
    label: "Golf Carts",
    href: "/shop/golf-carts/",
    columns: [
      {
        title: "Series",
        links: [
          { label: "All golf carts", href: "/shop/golf-carts/" },
          { label: "Performance Series", href: "/performance-series/" },
          { label: "Cloud Series", href: "/cloud-series/" },
          { label: "Vision Series", href: "/vision-series/" },
          { label: "Beast Series", href: "/beast-series/" },
          { label: "Specialty carts", href: "/specialty-carts/" },
        ],
      },
      {
        title: "Shop by need",
        links: [
          { label: "2-4 seaters", href: "/2-4-seater-golf-carts/" },
          { label: "6 seaters", href: "/6-seater-golf-carts/" },
          { label: "New inventory", href: "/new-inventory-golf-carts/" },
          { label: "Pre-owned", href: "/pre-owned-inventory-golf-carts/" },
          { label: "Compare models", href: "/compare-carts/" },
        ],
      },
    ],
    categories: ["golf-carts", "golf-cart-parts"],
    featured: "golf-carts",
  },
  {
    label: "Powersports",
    href: "/shop/electric-bikes/",
    columns: [
      {
        title: "Ride",
        links: [
          { label: "Electric bikes", href: "/shop/electric-bikes/" },
          { label: "Dirt bikes", href: "/shop/dirt-bikes/" },
          { label: "ATVs & UTVs", href: "/shop/atvs-utvs/" },
          { label: "Banshees", href: "/shop/banshees/" },
          { label: "Mini bikes & go-karts", href: "/shop/mini-bikes-go-karts/" },
          { label: "Scooters", href: "/shop/scooters/" },
          { label: "Compare bikes", href: "/compare-bikes/" },
        ],
      },
    ],
    categories: ["electric-bikes", "dirt-bikes", "atvs-utvs", "banshees", "mini-bikes-go-karts", "scooters"],
    featured: "electric-bikes",
  },
  {
    label: "Mowers",
    href: "/shop/zero-turn-mowers/",
    columns: [
      {
        title: "Mowers and parts",
        links: [
          { label: "Zero-turn mowers", href: "/shop/zero-turn-mowers/" },
          { label: "Walk-behind & snow", href: "/shop/walk-behind-mowers/" },
          { label: "Mower engines", href: "/shop/mower-engines/" },
          { label: "Parts & attachments", href: "/shop/mower-parts/" },
        ],
      },
      {
        title: "Mower guides",
        links: [
          { label: "Choosing a deck size", href: "/zero-turn-deck-size-guide/" },
          { label: "Buying a used zero-turn", href: "/used-zero-turn-mower-inspection-checklist/" },
          { label: "Replacing an engine", href: "/replacement-mower-engine-fitment-guide/" },
        ],
      },
    ],
    categories: ["zero-turn-mowers", "walk-behind-mowers", "mower-engines", "mower-parts"],
    featured: "zero-turn-mowers",
  },
  {
    label: "Parts",
    href: "/shop/powersports-parts/",
    columns: [
      {
        title: "Parts",
        links: [
          { label: "Car parts", href: "/shop/car-parts/" },
          { label: "Golf cart parts", href: "/shop/golf-cart-parts/" },
          { label: "Powersports parts", href: "/shop/powersports-parts/" },
          { label: "Mower engines", href: "/shop/mower-engines/" },
          { label: "Mower parts", href: "/shop/mower-parts/" },
        ],
      },
      {
        title: "Cart accessories",
        links: [
          { label: "All accessories", href: "/golf-cart-accessories/" },
          { label: "Baskets", href: "/baskets/" },
          { label: "Batteries", href: "/batteries/" },
          { label: "Covers", href: "/covers/" },
          { label: "Cupholders", href: "/cupholders/" },
          { label: "Mounts", href: "/mounts/" },
          { label: "Tires", href: "/tires/" },
          { label: "Windshields", href: "/windshields/" },
        ],
      },
    ],
    categories: PARTS,
    featured: "powersports-parts",
  },
  {
    label: "All Products",
    href: "/shop/",
    columns: [],
    categories: [...VEHICLES, ...PARTS],
    featured: "",
  },
];

export const MOBILE_NAV: NavItem[] = [
  ...MENUS.map((m) => ({
    label: m.label,
    href: m.href,
    links: m.columns.length
      ? m.columns.flatMap((c) => c.links)
      : [{ label: "Shop everything", href: "/shop/" }, ...MENUS[2].columns[0].links.slice(0, 6), ...MENUS[3].columns[0].links, ...MENUS[4].columns[0].links.slice(0, 3)],
  })),
  { label: "Track Shipment", href: "/track/" },
  { label: "Sell My Car", href: "/sell-my-car/" },
  { label: "Research", href: "/research/" },
  { label: "Financing", href: "/financing/" },
  { label: "Blog", href: "/blog/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const UTILITY_NAV: NavLink[] = [
  { label: "Track Shipment", href: "/track/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Sell My Car", href: "/sell-my-car/" },
  { label: "Financing", href: "/financing/" },
  { label: "Research", href: "/research/" },
  { label: "Blog", href: "/blog/" },
  { label: "Help", href: "/help/" },
];

/** Every column holds the same number of links, so the rows line up: keep it that way. */
export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "Vehicles",
    links: [
      { label: "Used cars", href: "/cars-for-sale/" },
      { label: "Golf carts", href: "/shop/golf-carts/" },
      { label: "Electric bikes", href: "/shop/electric-bikes/" },
      { label: "Dirt bikes", href: "/shop/dirt-bikes/" },
      { label: "ATVs & UTVs", href: "/shop/atvs-utvs/" },
      { label: "Scooters", href: "/shop/scooters/" },
    ],
  },
  {
    title: "Rides & parts",
    links: [
      { label: "Banshees", href: "/shop/banshees/" },
      { label: "Mini bikes & go-karts", href: "/shop/mini-bikes-go-karts/" },
      { label: "Car parts", href: "/shop/car-parts/" },
      { label: "Golf cart parts", href: "/shop/golf-cart-parts/" },
      { label: "Powersports parts", href: "/shop/powersports-parts/" },
      { label: "Cart accessories", href: "/golf-cart-accessories/" },
    ],
  },
  {
    title: "Mowers",
    links: [
      { label: "Zero-turn mowers", href: "/shop/zero-turn-mowers/" },
      { label: "Walk-behind & snow", href: "/shop/walk-behind-mowers/" },
      { label: "Mower engines", href: "/shop/mower-engines/" },
      { label: "Mower parts", href: "/shop/mower-parts/" },
      { label: "Deck size guide", href: "/zero-turn-deck-size-guide/" },
      { label: "Used mower checklist", href: "/used-zero-turn-mower-inspection-checklist/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about-us/" },
      { label: "Contact us", href: "/contact-us/" },
      { label: "Blog", href: "/blog/" },
      { label: "Book a visit", href: "/request-appointment/" },
      { label: "Sell your car", href: "/sell-my-car/" },
      { label: "Financing", href: "/financing/" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help", href: "/help/" },
      { label: "Returns and refunds", href: "/returns-and-refunds/" },
      { label: "Product registration", href: "/product-registration/" },
      { label: "Track a shipment", href: "/track/" },
      { label: "Compare golf carts", href: "/compare-golf-carts/" },
      { label: "Your cart", href: "/cart/" },
    ],
  },
];

export const LEGAL_NAV: NavLink[] = [
  { label: "Terms of Use", href: "/terms-of-use/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Privacy", href: "/termsandprivacy/" },
  { label: "Golf Series", href: "/golf-series/" },
  { label: "G4", href: "/g4/" },
  { label: "Cart Inventory", href: "/inventory-golf-carts/" },
];
