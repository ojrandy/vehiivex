/** Car-only attributes, stored in Product.specs.shop.car. Safe to import anywhere. */
export type CarAttrs = {
  model?: string;
  body?: string;
  mileage?: number;
  fuel?: string;
  transmission?: string;
  drivetrain?: string;
  color?: string;
  /** Affiliate partner listing: shown with credit, sold by the partner, never orderable here. */
  source?: string;
  sourceUrl?: string;
  currency?: "USD" | "GBP";
};

export const BODY_TYPES = ["Sedan", "SUV", "Truck", "Hatchback", "Coupe", "Convertible", "Van", "Wagon"] as const;
export const FUEL_TYPES = ["Gasoline", "Hybrid", "Electric", "Diesel"] as const;
export const POPULAR_MAKES = ["Toyota", "Ford", "Chevrolet", "Honda", "Nissan", "Hyundai", "Kia", "Subaru", "GMC", "Jeep"];

export const bodyPlural = (b: string) => (b === "SUV" ? "SUVs" : `${b}s`);
