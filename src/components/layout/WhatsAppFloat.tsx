import { FaWhatsapp } from "react-icons/fa";
import { brand } from "@/lib/brand";

export function WhatsAppFloat() {
  const href = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${brand.name}, I would like to inquire about renting a car.`,
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-cta-location="floating_button"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-110 active:scale-95 md:flex"
    >
      <FaWhatsapp className="h-8 w-8" aria-hidden="true" />
    </a>
  );
}