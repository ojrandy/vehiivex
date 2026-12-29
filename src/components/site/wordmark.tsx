import Image from "next/image";
import { SITE_NAME } from "@/lib/brand";

/** Site logo. Set the height with a class; the width follows. `onDark` keeps the white lettering. */
export function Wordmark({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <Image
      src={onDark ? "/images/brand/logo-on-dark.png" : "/images/brand/logo-on-light.png"}
      alt={SITE_NAME}
      width={640}
      height={231}
      loading="eager"
      className={`logo block w-auto ${className}`}
    />
  );
}
