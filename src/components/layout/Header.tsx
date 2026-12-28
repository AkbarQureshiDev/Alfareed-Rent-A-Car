"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Dropdown } from "antd";
import { CloseOutlined, MenuOutlined } from "@ant-design/icons";
import {
  FiArrowRight,
  FiBriefcase,
  FiChevronDown,
  FiGrid,
  FiInfo,
  FiMapPin,
  FiPhone,
  FiSettings,
  FiShield,
  FiStar,
  FiTruck,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/data/navigation";
import { formatPhoneDisplay } from "@/lib/brand";
import { cn } from "@/lib/utils";
import type { NavItem, NavLink } from "@/types";

const WHATSAPP_URL = "https://wa.me/923335786541";

const DROPDOWN_KEYS = new Set(["/about", "/cars", "/city-services", "/services", "/blog"]);
const CENTERED_DROPDOWN_KEYS = new Set(["/cars", "/city-services"]);

function isActive(pathname: string, item: NavItem) {
  if (item.href === "/") return pathname === "/";
  if (pathname === item.href) return true;
  if (item.children?.some((child) => pathname === child.href)) return true;
  if (item.groups?.some((group) => group.items.some((child) => pathname === child.href))) return true;
  return pathname.startsWith(`${item.href}/`);
}

function hasHoverDropdown(item: NavItem) {
  return DROPDOWN_KEYS.has(item.href) && Boolean(item.children?.length || item.groups?.length);
}

function renderCleanIcon(iconName?: string) {
  const key = (iconName ?? "").toLowerCase();

  if (key.includes("car") || key.includes("direction") || key.includes("truck")) {
    return <FiTruck className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("location") || key.includes("city") || key.includes("map") || key.includes("place")) {
    return <FiMapPin className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("phone") || key.includes("call") || key.includes("contact")) {
    return <FiPhone className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("star") || key.includes("featured")) {
    return <FiStar className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("shield") || key.includes("safe") || key.includes("verified")) {
    return <FiShield className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("group") || key.includes("team")) {
    return <FiUsers className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("person") || key.includes("user") || key.includes("account")) {
    return <FiUser className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("setting") || key.includes("build") || key.includes("service")) {
    return <FiSettings className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("briefcase") || key.includes("business")) {
    return <FiBriefcase className="h-4 w-4 shrink-0" />;
  }
  if (key.includes("info") || key.includes("about")) {
    return <FiInfo className="h-4 w-4 shrink-0" />;
  }

  return <FiGrid className="h-4 w-4 shrink-0" />;
}

function NavIcon({ item }: { item: Pick<NavLink, "icon" | "logo" | "label"> }) {
  if (item.logo) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={item.logo}
        alt={`${item.label} brand logo`}
        width={16}
        height={16}
        loading="lazy"
        decoding="async"
        className="h-4 w-4 shrink-0 object-contain"
      />
    );
  }
  if (!item.icon) return <FiUser className="h-4 w-4 shrink-0" />;
  return renderCleanIcon(item.icon);
}

function DarkMenuLink({
  item,
  onClick,
  className,
}: {
  item: NavLink & { danger?: boolean; disabled?: boolean };
  onClick?: () => void;
  className?: string;
}) {
  if (item.disabled) {
    return (
      <span
        aria-disabled="true"
        className={cn(
          "flex w-full cursor-not-allowed items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] text-white/35 select-none",
          className,
        )}
      >
        <NavIcon item={item} />
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
      </span>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] transition-colors",
        item.danger
          ? "text-[#e5534b] hover:bg-[#e5534b]/15 hover:text-[#ff6b63]"
          : "text-white/85 hover:bg-white/10 hover:text-white",
        className,
      )}
    >
      <NavIcon item={item} />
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
    </Link>
  );
}

function AntDarkDropdownMenu({ item }: { item: NavItem }) {
  const isCenteredLargeMenu = CENTERED_DROPDOWN_KEYS.has(item.href) && Boolean(item.groups?.length);

  return (
    <div
      className={cn(
        "rounded-lg border border-white/12 bg-[#1f1f1f] p-3 text-white shadow-[0_12px_32px_rgba(0,0,0,0.65)]",
        isCenteredLargeMenu ? "w-[min(1040px,calc(100vw-2rem))]" : "min-w-[240px] max-w-[800px]",
      )}
    >
      {item.children?.length ? (
        <ul className={cn("space-y-0.5", item.groups?.length ? "mb-2 border-b border-white/10 pb-2" : undefined)}>
          {item.children.map((child) => (
            <li key={`${child.href}-${child.label}`}>
              <DarkMenuLink item={child} />
            </li>
          ))}
        </ul>
      ) : null}

      {item.groups?.length ? (
        <div
          className={cn(
            "gap-4 p-1.5",
            isCenteredLargeMenu
              ? "flex flex-col xl:flex-row xl:gap-0"
              : item.groups.length === 2
                ? "grid grid-cols-2"
                : "grid grid-cols-2 xl:grid-cols-3",
          )}
        >
          {item.groups.map((group) => {
            const isWideList = group.label === "All Cars" || group.label === "All Cities";
            return (
              <div
                key={group.label}
                className={cn(
                  isCenteredLargeMenu
                    ? isWideList
                      ? "min-w-0 flex-1 xl:pl-5"
                      : "w-full shrink-0 xl:w-[230px] xl:border-r xl:border-white/10 xl:pr-5"
                    : "min-w-0",
                )}
              >
                <div className="mb-2 flex items-center justify-between gap-2 px-2.5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-white/45">
                    {group.label}
                  </p>
                  {group.label === "All Cars" ? (
                    <Link href="/cars" className="text-[11px] font-medium text-white/75 hover:text-white hover:underline">
                      View all
                    </Link>
                  ) : null}
                </div>
                <ul
                  className={cn(
                    isWideList
                      ? "grid grid-cols-2 gap-x-2 gap-y-1 sm:grid-cols-3 lg:grid-cols-4"
                      : "space-y-0.5",
                  )}
                >
                  {group.items.map((child) => (
                    <li key={`${child.href}-${child.label}`} className="min-w-0">
                      <DarkMenuLink item={child} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [centeredOffsets, setCenteredOffsets] = useState<Record<string, number>>({});
  const headerRef = useRef<HTMLElement | null>(null);
  const triggerRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const updateCenteredOffsets = () => {
    const headerRect = headerRef.current?.getBoundingClientRect();
    if (!headerRect) return;

    const headerCenter = headerRect.left + headerRect.width / 2;
    const next: Record<string, number> = {};

    for (const href of CENTERED_DROPDOWN_KEYS) {
      const triggerEl = triggerRefs.current[href];
      if (!triggerEl) continue;
      const triggerRect = triggerEl.getBoundingClientRect();
      const triggerCenter = triggerRect.left + triggerRect.width / 2;
      next[href] = Math.round(headerCenter - triggerCenter);
    }

    setCenteredOffsets(next);
  };

  useEffect(() => {
    if (!mounted) return;
    updateCenteredOffsets();
    window.addEventListener("resize", updateCenteredOffsets);
    return () => window.removeEventListener("resize", updateCenteredOffsets);
  }, [mounted, pathname]);

  const phoneDisplay = formatPhoneDisplay();

  const mobileMenu =
    open && mounted
      ? createPortal(
          <div className="fixed inset-0 z-[100] flex flex-col bg-black font-[family-name:var(--font-poppins)] text-white xl:hidden" role="dialog" aria-modal="true">
            <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-black px-4 sm:h-16 sm:px-6">
              <div className="flex shrink-0 items-center">
                <Logo className="h-7 max-w-[120px] sm:h-8 sm:max-w-[140px]" />
              </div>
              <button
                type="button"
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/15 bg-[#18181b] text-white transition hover:bg-[#222226]"
                onClick={() => setOpen(false)}
              >
                <CloseOutlined className="text-[18px]" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-black">
              <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-1 px-4 py-3 pb-10 sm:px-6">
                {mainNav.map((item) => {
                  const menu = hasHoverDropdown(item);
                  const expanded = mobileSection === item.href;
                  const active = isActive(pathname, item);

                  if (!menu) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "inline-flex items-center gap-3 rounded-[10px] px-3 py-3 text-sm text-white",
                          active
                            ? "bg-white/10 font-semibold underline decoration-white/80 underline-offset-4"
                            : "hover:bg-white/5",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        <NavIcon item={item} />
                        {item.label}
                      </Link>
                    );
                  }

                  return (
                    <div key={item.href} className="overflow-hidden rounded-[12px]">
                      <button
                        type="button"
                        className={cn(
                          "flex w-full items-center justify-between gap-2 rounded-[12px] px-3 py-3 text-left text-sm text-white",
                          active || expanded ? "bg-white/10 font-medium" : "hover:bg-white/5",
                        )}
                        aria-expanded={expanded}
                        onClick={() => setMobileSection(expanded ? null : item.href)}
                      >
                        <span className={cn("inline-flex min-w-0 items-center gap-3", expanded && "font-semibold")}>
                          <NavIcon item={item} />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <FiChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-white/70 transition-transform duration-200",
                            expanded && "rotate-180 text-white",
                          )}
                        />
                      </button>

                      {expanded ? (
                        <div className="mt-1 space-y-3 rounded-[12px] border border-white/10 bg-[#18181b] px-3 py-3">
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-white hover:underline"
                            onClick={() => setOpen(false)}
                          >
                            <FiArrowRight className="h-4 w-4" />
                            View all {item.label}
                          </Link>

                          {item.children?.length ? (
                            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {item.children.map((child) => (
                                <DarkMenuLink
                                  key={`${child.href}-${child.label}`}
                                  item={child}
                                  onClick={() => setOpen(false)}
                                  className="border border-white/10 bg-white/5 py-2.5 text-xs sm:text-sm"
                                />
                              ))}
                            </div>
                          ) : null}

                          {item.groups?.map((group) => (
                            <div key={group.label}>
                              <p className="mb-1.5 px-1 text-[11px] font-semibold uppercase tracking-wider text-white/60">
                                {group.label}
                              </p>
                              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                                {group.items.map((child) => (
                                  <DarkMenuLink
                                    key={`${child.href}-${child.label}`}
                                    item={child}
                                    onClick={() => setOpen(false)}
                                    className="border border-white/10 bg-white/5 py-2.5 text-xs sm:text-sm"
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}

                <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="inline-flex w-full items-center justify-center rounded-[10px] border border-white/10 bg-[#2a2a2d] px-6 py-3 text-sm font-semibold text-[#f3f4f6] transition hover:border-white/20 hover:bg-[#3a3a3f] hover:text-white"
                  >
                    {phoneDisplay}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="inline-flex w-full items-center justify-center rounded-[10px] bg-white px-6 py-3 text-sm font-semibold text-[#111113] transition hover:bg-white/90"
                  >
                    Book a Car
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-50 border-b border-white/10 bg-black font-[family-name:var(--font-poppins)] text-white">
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 xl:h-[76px] xl:px-10">
          <div className="flex shrink-0 items-center justify-start">
            <Logo priority className="h-7 max-w-[130px] sm:h-8 sm:max-w-[150px]" />
          </div>

          <nav className="hidden h-full items-center gap-7 xl:flex xl:gap-8 2xl:gap-9">
            {mainNav.map((item) => {
              const active = isActive(pathname, item);
              const dropdown = hasHoverDropdown(item);
              const isCentered = CENTERED_DROPDOWN_KEYS.has(item.href);

              if (!dropdown) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center whitespace-nowrap px-1.5 py-1 text-[15px] font-medium tracking-[-0.01em] transition-colors",
                      active
                        ? "text-white underline decoration-white/90 decoration-[1.5px] underline-offset-[6px]"
                        : "text-white/90 hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <Dropdown
                  key={item.href}
                  trigger={["hover"]}
                  placement={isCentered ? "bottom" : "bottomLeft"}
                  align={isCentered ? { offset: [centeredOffsets[item.href] ?? 0, 8] } : undefined}
                  mouseEnterDelay={0.08}
                  mouseLeaveDelay={0.14}
                  onOpenChange={(isOpen) => {
                    if (isOpen && isCentered) updateCenteredOffsets();
                  }}
                  popupRender={() => <AntDarkDropdownMenu item={item} />}
                >
                  <Link
                    ref={(el) => {
                      if (isCentered) triggerRefs.current[item.href] = el;
                    }}
                    href={item.href}
                    className={cn(
                      "group inline-flex h-full items-center gap-1 whitespace-nowrap px-1.5 py-1 text-[15px] font-medium tracking-[-0.01em] transition-colors",
                      active
                        ? "text-white underline decoration-white/90 decoration-[1.5px] underline-offset-[6px]"
                        : "text-white/90 hover:text-white",
                    )}
                  >
                    <span>{item.label}</span>
                    <FiChevronDown className="h-4 w-4 text-white/75 transition-transform duration-200 group-hover:rotate-180 group-hover:text-white" />
                  </Link>
                </Dropdown>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center xl:flex">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center whitespace-nowrap rounded-[10px] border border-white/10 bg-[#2a2a2d] px-4 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#f3f4f6] transition hover:border-white/20 hover:bg-[#3a3a3f] hover:text-white"
            >
              {phoneDisplay}
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center whitespace-nowrap rounded-[10px] border border-white/10 bg-[#2a2a2d] px-3.5 text-xs font-semibold text-[#f3f4f6] transition hover:border-white/20 hover:bg-[#3a3a3f] hover:text-white sm:h-10 sm:px-4 sm:text-sm"
            >
              {phoneDisplay}
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/15 bg-[#141416] text-white transition hover:bg-[#1c1c20] sm:h-10 sm:w-10"
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <CloseOutlined className="text-[18px]" /> : <MenuOutlined className="text-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenu}
    </>
  );
}