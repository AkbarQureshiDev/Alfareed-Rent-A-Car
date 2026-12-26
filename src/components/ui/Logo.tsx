import Image from "next/image";
import Link from "next/link";
import logo from "@/lib/logo-transparent.png";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className, priority = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={brand.name}
    >
      <Image
        src={logo}
        alt={brand.name}
        priority={priority}
        className="h-full w-auto max-w-full object-contain object-left"
        sizes="(max-width: 640px) 100px, (max-width: 1024px) 120px, 130px"
      />
    </Link>
  );
}
