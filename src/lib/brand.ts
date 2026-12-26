export const brand = {
  name: "Al Fareed Rental Car",
  shortName: "Al Fareed",
  tagline: "Chauffeur-driven car rental in Islamabad & Rawalpindi",
  phone: "0333-5786541",
  phoneE164: "+923335786541",
  whatsapp: "923335786541",
  email: "info@alfareedrentalcar.com",
  currency: "PKR",
  location: {
    label: "Rawalpindi Head Office (Serving Islamabad & Twin Cities)",
    streetAddress: "Flat No SN 428, Street No 15 E, Khan Plaza, British Homes",
    city: "Rawalpindi",
    region: "Punjab",
    postalCode: "46000",
    country: "PK",
    address: "Flat No SN 428, Street No 15 E, Khan Plaza, British Homes, Rawalpindi, 46000",
    mapsUrl: "https://share.google/Te0Ak31NfGzEQMg9N",
    reviewUrl: "https://g.page/r/CRdvJ4tjFcSLEBM/review",
  },
  social: {
    facebook: "https://www.facebook.com/share/19ndVHtt5T/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/alfareedrentalcar/",
    tiktok: "",
    twitter: "https://x.com/alfareedrental",
    pinterest: "https://www.pinterest.com/alfareedcar/",
  },
  googleBusiness: "https://share.google/Te0Ak31NfGzEQMg9N",
  colors: {
    primary: "#000000",
    secondary: "#0073FF",
    accent: "#FFE500",
    background: "#FFFFFF",
  },
} as const;

export function formatPrice(amount: number) {
  return `${brand.currency} ${amount.toLocaleString("en-PK")}`;
}

/** Display phone for UI (same number used for Call Us everywhere) */
export function formatPhoneDisplay() {
  const digits = brand.phone.replace(/\D/g, "");
  if (digits.length === 11) {
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }
  return brand.phone;
}
