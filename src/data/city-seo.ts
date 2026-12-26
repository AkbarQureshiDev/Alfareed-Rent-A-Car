import type { CityPage, FaqItem } from "@/types";

export type CitySeoContent = {
  heading: string;
  intro: string[];
  highlightsTitle: string;
  highlights: { title: string; text: string }[];
  localAreas?: { label: string; href?: string }[];
  faqs: FaqItem[];
  showPriceTable?: boolean;
  showOfficeNap?: boolean;
  priceSlugs?: string[];
};

const ISLAMABAD_SLUGS = [
  "suzuki-alto",
  "toyota-corolla-gli-manual",
  "toyota-corolla",
  "toyota-corolla-grande",
  "honda-civic-2022",
  "honda-civic-2025",
  "honda-br-v",
  "hyundai-tucson",
  "toyota-fortuner",
  "toyota-prado",
  "toyota-land-cruiser-v8",
  "grand-cabin",
  "audi-a6",
  "mercedes-maybach",
];

const RAWALPINDI_SLUGS = [
  "suzuki-alto",
  "suzuki-wagon-r",
  "toyota-corolla-gli-manual",
  "toyota-corolla",
  "changan-karvaan",
  "honda-br-v",
  "toyota-fortuner",
  "toyota-prado",
  "grand-cabin",
  "coaster-4c",
  "audi-a6",
];

export const citySeoMap: Record<string, CitySeoContent> = {
  islamabad: {
    heading: "Car Rental with Driver Across Islamabad Sectors",
    intro: [
      "Getting around Islamabad is easiest when a trained chauffeur handles the sectors, signals, and parking. Whether you are heading from F-6 or Blue Area to a meeting, receiving family at Islamabad International Airport, or loading bags for Murree, Al Fareed Rental Car delivers clean vehicles straight to your doorstep.",
      "Dispatched from our nearby Rawalpindi head office in British Homes, we cover central F-sectors, G-sectors, DHA, Gulberg Greens, PWD, B-17, and Bahria Town — with transparent daily PKR catalog rates starting at PKR 4,000/day.",
    ],
    highlightsTitle: "Popular Islamabad Routes & Services",
    highlights: [
      {
        title: "Airport Runs via Srinagar Highway",
        text: "Punctual 24/7 pickups and drop-offs to Islamabad International Airport (ISB) with flight tracking.",
      },
      {
        title: "Corporate, Embassy & NGO Visits",
        text: "Clean sedans, SUVs, and bilingual drivers on request for Blue Area and diplomatic schedules.",
      },
      {
        title: "Hill Trips & Northern Departures",
        text: "Direct departures from Islamabad to Murree, Naran, Hunza, Skardu, and Swat in diesel SUVs.",
      },
    ],
    localAreas: [
      { label: "F-6 Islamabad", href: "/rent-a-car/f-6-islamabad" },
      { label: "F-7 Islamabad", href: "/rent-a-car/f-7-islamabad" },
      { label: "F-8 Islamabad", href: "/rent-a-car/f-8-islamabad" },
      { label: "Blue Area", href: "/rent-a-car/blue-area" },
      { label: "G-11 Islamabad", href: "/rent-a-car/g-11-islamabad" },
      { label: "G-13 Islamabad", href: "/rent-a-car/g-13-islamabad" },
      { label: "DHA Islamabad", href: "/rent-a-car/dha-islamabad" },
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "Gulberg Greens", href: "/rent-a-car/gulberg-greens" },
      { label: "PWD Islamabad", href: "/rent-a-car/pwd-islamabad" },
      { label: "B-17 Islamabad", href: "/rent-a-car/b-17-islamabad" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ISLAMABAD_SLUGS,
    faqs: [
      {
        question: "How much does car rental cost in Islamabad per day?",
        answer:
          "Verified daily catalog rates start at PKR 4,000 for a Suzuki Alto Manual, PKR 5,000–7,000 for Toyota Corolla variants, PKR 10,000–15,000 for Honda Civic and crossover SUVs, PKR 14,000–15,000 for Fortuner and Prado, and PKR 35,000+ for Land Cruiser and luxury models. Fuel and tolls are confirmed separately before booking.",
      },
      {
        question: "What is the cheapest car I can rent in Islamabad?",
        answer:
          "The Suzuki Alto Manual is our most affordable option at PKR 4,000/day with a professional driver, followed by Alto Automatic, Swift Manual, Yaris Manual, and Corolla GLi Manual at PKR 5,000/day.",
      },
      {
        question: "Is a driver included with every Islamabad car rental?",
        answer:
          "Yes. Every Al Fareed rental includes a background-checked, professional chauffeur. Passenger records only require a valid CNIC or passport — no driving license needed when riding with our driver.",
      },
      {
        question: "Can I book in Islamabad and travel to Rawalpindi or Murree?",
        answer:
          "Yes. Cross-city Islamabad–Rawalpindi travel is standard, and outstation trips to Murree, Taxila, Abbottabad, or northern valleys can start directly from your Islamabad pickup address.",
      },
    ],
  },
  rawalpindi: {
    heading: "Local Rawalpindi Office & Fast Twin-City Dispatch",
    intro: [
      "Unlike remote booking portals, Al Fareed Rental Car is physically based in Rawalpindi at Khan Plaza, British Homes (46000). That means faster dispatch across Saddar, Cantt, Chaklala, Satellite Town, Askari areas, and Bahria Town — with drivers who know older avenues, peak-hour shortcuts, and direct links into Islamabad and the M-1/M-2 Motorways.",
      "Whether you need an Alto or Corolla for family errands and hospital visits, a 7-seater Karvaan or BR-V for gatherings, or luxury sedans and Coasters for Rawalpindi wedding convoys, you get clear upfront PKR pricing and 24/7 phone/WhatsApp support.",
    ],
    highlightsTitle: "Common Rawalpindi Bookings",
    highlights: [
      {
        title: "Family Weddings & Convoys",
        text: "Baraat lead cars, matching SUVs, and 13–28 seat Hiace/Coaster guest shuttles across Rawalpindi marquees.",
      },
      {
        title: "Direct ISB Airport & Islamabad Links",
        text: "Reliable door-to-terminal rides from Saddar, Cantt, Chaklala, and British Homes — day or night.",
      },
      {
        title: "Errands & Intercity Travel",
        text: "Senior-friendly city sedans plus motorway-ready vehicles via M-1, M-2, and GT Road.",
      },
    ],
    localAreas: [
      { label: "Saddar Rawalpindi", href: "/rent-a-car/saddar-rawalpindi" },
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "Taxila", href: "/rent-a-car/taxila" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "PWD Islamabad", href: "/rent-a-car/pwd-islamabad" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: RAWALPINDI_SLUGS,
    faqs: [
      {
        question: "Where is Al Fareed Rental Car located in Rawalpindi?",
        answer:
          "Our head office is at Flat No SN 428, Street No 15 E, Khan Plaza, British Homes, Rawalpindi, 46000. Call or WhatsApp 0333-5786541 to confirm vehicle readiness or schedule a visit.",
      },
      {
        question: "Do you cover Saddar, Cantt, Chaklala, and Satellite Town?",
        answer:
          "Yes. Our chauffeurs regularly pick up and drop off across Saddar, Cantt, Chaklala, Askari, Satellite Town, Westridge, Peshawar Road, and Bahria Town.",
      },
      {
        question: "How much is a Toyota Corolla, Prado, or Hiace in Rawalpindi?",
        answer:
          "Catalog daily rates with driver are PKR 5,000–7,000 for Toyota Corolla models, PKR 15,000 for a Toyota Prado, and PKR 16,000 for a 13–14 seat Toyota Hiace. Confirm fuel and outstation terms before finalizing.",
      },
      {
        question: "Can I book a car from Rawalpindi directly to Islamabad Airport?",
        answer:
          "Yes. We run 24/7 airport drop-offs and return pickups with real-time flight tracking from every Rawalpindi neighborhood.",
      },
    ],
  },
  "islamabad-airport": {
    heading: "Terminal Pickup Guide — Islamabad International Airport (ISB)",
    intro: [
      "Arriving at Islamabad International Airport (ISB) after a long flight is smoother when a vetted chauffeur is already tracking your landing. Share your flight number and suitcase count in advance, and we coordinate meet-and-greet right at the arrivals area with direct door-to-door service across Islamabad, Rawalpindi, Murree, Abbottabad, and beyond.",
      "Looking for multi-city airport transfers in Lahore, Karachi, or Sialkot too? Explore our nationwide Airport Pick & Drop service page.",
    ],
    highlightsTitle: "ISB Drive Times & Luggage Sizing",
    highlights: [
      {
        title: "Approx. Drive Times from ISB",
        text: "Central Islamabad: ~30–45 min · Rawalpindi: ~35–55 min · Taxila: ~45–60 min · Murree: ~2–3 hrs (traffic & weather dependent).",
      },
      {
        title: "1–3 Passengers + 2–3 Bags",
        text: "Toyota Corolla, Toyota Yaris, or Honda City offer clean trunk space and smooth comfort.",
      },
      {
        title: "4–14 Passengers & Heavy Luggage",
        text: "Choose Honda BR-V, Toyota Fortuner, Prado, or a 13–14 seat Hiace Grand Cabin for overseas family arrivals.",
      },
    ],
    localAreas: [
      { label: "Airport Pick & Drop Service", href: "/services/airport-pick-drop" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
      { label: "Murree", href: "/rent-a-car/murree" },
      { label: "Route & Trip Planner", href: "/city-services#trip-planner" },
    ],
    showPriceTable: true,
    priceSlugs: ["toyota-corolla", "honda-civic-2025", "honda-br-v", "toyota-fortuner", "toyota-prado", "grand-cabin", "mercedes-s400"],
    faqs: [
      {
        question: "How will I meet my driver at Islamabad Airport (ISB)?",
        answer:
          "Your chauffeur waits at the arrivals exit with a name board. Before landing, we share the driver's phone number and vehicle plate via WhatsApp so you connect smoothly using airport Wi-Fi or your mobile SIM.",
      },
      {
        question: "Is flight delay tracking included for ISB arrivals?",
        answer:
          "Yes. When you share your flight number, our dispatch team monitors arrival updates and adjusts your pickup time automatically for delays or early landings.",
      },
      {
        question: "Can I book both arrival pickup and return airport drop-off?",
        answer:
          "Yes. You can lock in your outbound departure ride at the same time as your landing transfer for a fixed quoted schedule.",
      },
    ],
  },
};

export function getCitySeoContent(city: CityPage): CitySeoContent | null {
  return citySeoMap[city.slug] ?? null;
}
