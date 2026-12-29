import Image from "next/image";

/** Official manufacturer marks in public/images/makes/<slug>.png. */
const MAKES = new Set(["toyota", "ford", "chevrolet", "honda", "nissan", "hyundai", "kia", "subaru", "gmc", "jeep", "mazda", "volkswagen", "ram", "dodge", "bmw", "mercedes-benz", "lexus", "audi", "acura", "tesla"]);

/** Decorative: always sits beside the make's name. Renders nothing for a make without a logo. */
export function MakeLogo({ make, className }: { make: string; className: string }) {
  const slug = make.trim().toLowerCase().replace(/\s+/g, "-");
  if (!MAKES.has(slug)) return null;
  return (
    <span aria-hidden="true" className={`relative block shrink-0 ${className}`}>
      <Image src={`/images/makes/${slug}.png`} alt="" fill sizes="96px" className="object-contain" />
    </span>
  );
}
