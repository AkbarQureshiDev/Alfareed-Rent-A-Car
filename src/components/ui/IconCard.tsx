import Link from "next/link";
import { cn } from "@/lib/utils";

type IconCardProps = {
  icon: string;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
  className?: string;
};

export function IconCard({
  icon,
  title,
  text,
  href,
  linkLabel = "Learn more",
  className,
}: IconCardProps) {
  const body = (
    <>
      <span className="icon-card-icon inline-flex h-11 w-11 items-center justify-center rounded-lg">
        <span className="material-symbols-outlined text-[22px]">{icon}</span>
      </span>
      <h3 className="mt-5 font-heading text-lg font-bold text-primary sm:text-xl">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{text}</p>
      {href ? (
        <span className="icon-card-link mt-5 text-sm font-semibold transition group-hover:underline">
          {linkLabel}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn("icon-card group flex h-full flex-col", className)}>
        {body}
      </Link>
    );
  }

  return <div className={cn("icon-card flex h-full flex-col", className)}>{body}</div>;
}
